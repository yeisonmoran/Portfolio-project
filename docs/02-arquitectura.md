# Arquitectura del proyecto

## Stack

- Frontend: React 19 + Vite 8, JavaScript y CSS tradicional.
- Router: React Router.
- Backend: Node.js + Express.
- Base de datos: Supabase (PostgreSQL).
- IA: Gemini, llamada únicamente desde el backend.

## Principio principal

La base de datos es la fuente única del contenido. El frontend nunca consulta Supabase ni Gemini directamente: todas las peticiones pasan por Express. Esto evita duplicar datos y mantiene las claves privadas fuera del navegador.

```text
React → Express → Supabase
                → Gemini
```

## Estructura

```text
src/
├─ components/     UI reutilizable y secciones
├─ context/        PortfolioContext y ChatContext
├─ data/           navegación y sugerencias del chat
├─ hooks/          lógica reutilizable con estado
├─ pages/          vistas de ruta
├─ services/       llamadas al backend
├─ styles/         CSS global, layout, componentes y páginas
└─ utils/          constantes, validaciones y almacenamiento local

server/
├─ src/config/     variables de entorno
├─ src/db/         cliente de Supabase
├─ src/controllers/ orquestación HTTP
├─ src/middlewares/ validación y errores
├─ src/routes/     endpoints
├─ src/services/   consultas a Supabase y Gemini
├─ src/prompts/    instrucciones del asistente
├─ scripts/        verificación de esquema y datos
└─ db/             schema.sql y seed.sql

docs/              documentación del proceso
```

## Flujo del portafolio

```text
Supabase
  → server/services/portfolioService.js
  → GET /api/portfolio
  → src/services/portfolioService.js
  → PortfolioContext
  → páginas y componentes por props
```

`PortfolioProvider` hace una sola petición al iniciar la aplicación y comparte los perfiles, proyectos, experiencias, estudios, stack y propuesta de valor. Las páginas consumen `usePortfolio()`.

## Flujo del explorador de proyectos

```text
PortfolioContext
  → ProjectsPage
  → ProjectFilters (categoría select + tecnología libre)
  → filterProjects (categoría exacta + tecnología parcial)
  → paginateItems (10 por página)
  → ProjectCard
  → ProjectDetailPanel
  → ?proyecto=<slug>
```

`HomePage` reutiliza `ProjectCard` y enlaza al mismo detalle. `ProjectsPage` guarda los filtros en borrador y los aplicados por separado: el formulario no altera la lista hasta pulsar “Filtrar”, y “Limpiar filtros” restablece ambos. La página vive en `useState`; el proyecto abierto se guarda en la URL para que el enlace se pueda recargar o compartir. El panel lateral se comporta como un diálogo: enfoca el cierre, atrapa el foco, cierra con `Escape` y restaura el foco al salir.

## Flujo del chat

```text
ChatPage
  → ChatComposer
  → ChatContext
  → chatService
  → POST /api/chat
  → chatController
  → chatService (historial en Supabase)
  → geminiService
  → Gemini
  → respuesta guardada en chat_messages
  → ChatContext actualiza la interfaz
```

El frontend solo guarda un identificador anónimo de sesión (`sessionId`) en `localStorage`. El historial real vive en la tabla `chat_messages`. La misma vista renderiza el bloque completo de contacto (introducción y `ContactForm`) debajo de la conversación.

## Flujo de la propuesta de valor

```text
Supabase (value_propositions + tech_stack)
  → portfolioService
  → GET /api/portfolio
  → PortfolioContext
  → ValuePropositionPage
  → ValueSection + ValueCard
  → ValueTechSection
  → ValueCta
```

`value_propositions.category` separa servicios, problemas, beneficios y principios. Las tecnologías se reutilizan del stack general; el footer sigue siendo el componente compartido de `MainLayout`.

## Flujo del formulario de contacto

```text
ContactForm
  → useContactForm
  → contactService
  → POST /api/contact
  → contactController
  → contact_messages
```

La validación se hace en el cliente y se repite en el backend.

## Contextos

- `PortfolioContext`: datos remotos compartidos por varias vistas. Evita repetir la misma petición.
- `ChatContext`: mensajes, estado de envío y errores del chat. Se mantiene al navegar entre vistas.

La guía archivo por archivo, el glosario y la tabla de “si borras esta línea” están en [`08-guia-del-codigo.md`](08-guia-del-codigo.md).

No se usa contexto para los filtros de proyectos: ese estado es local a `ProjectsPage` (`useState` para los filtros en borrador, los aplicados y la página). Las funciones puras de `src/data/projects.js` hacen el filtrado y la paginación.

## Decisiones

- React Router porque hay cinco vistas con URLs propias.
- Sin TypeScript: el proyecto es académico y usa JavaScript.
- Sin librerías de UI: se usan componentes propios y CSS tradicional.
- Sin streaming de IA en la primera versión: la respuesta llega completa y luego se guarda.
- Sin base de datos local: Supabase es la fuente de verdad.
- RLS activado y sin políticas públicas: el backend usa la service role key.
