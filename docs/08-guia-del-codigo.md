# Guía del código para principiantes

Esta guía explica el proyecto en el orden en que conviene leerlo. No reemplaza a los demás documentos: sirve para entender **qué hace cada archivo**, **por qué está así** y **qué se rompe si se borra una línea importante**.

## 1. La idea en una frase

El navegador (React) pide los datos a una API (Express); la API los lee de una base de datos (Supabase/PostgreSQL) y también habla con Gemini. El navegador nunca ve las claves privadas.

```text
React  →  Express  →  Supabase
                  →  Gemini
```

## 2. Ruta de lectura recomendada

1. `index.html`: punto de entrada. Solo tiene `<div id="root">` y carga `src/main.jsx`.
2. `src/main.jsx`: monta React y envuelve la app con `BrowserRouter`, `PortfolioProvider` y `ChatProvider`.
3. `src/App.jsx`: define las rutas (`/`, `/proyectos`, `/stack`, `/chat`, `/propuesta-de-valor`).
4. `src/components/layout/MainLayout.jsx`: header, contenido y footer compartidos.
5. Una página, por ejemplo `src/pages/HomePage.jsx`.
6. Un hook, por ejemplo `src/hooks/usePortfolio.js`.
7. Un contexto, por ejemplo `src/context/PortfolioProvider.jsx`.
8. Un servicio del frontend, por ejemplo `src/services/portfolioService.js`.
9. Una ruta del backend: `server/src/routes/`.
10. Un controlador: `server/src/controllers/`.
11. Un servicio del backend: `server/src/services/portfolioService.js`.
12. La base de datos: `server/db/schema.sql` y `server/db/seed.sql`.

## 3. Mapa de archivos

### Entrada y layout

| Archivo | Qué hace |
|---|---|
| `index.html` | Título, descripción y `<div id="root">`. |
| `src/main.jsx` | Crea la raíz de React y monta los proveedores globales. |
| `src/App.jsx` | Tabla de rutas: qué página se muestra en cada URL. |
| `src/components/layout/MainLayout.jsx` | Estructura visual común a todas las páginas. |
| `src/components/layout/Header.jsx` | Marca, menú móvil y apertura/cierre con `Escape`. |
| `src/components/layout/Navbar.jsx` | Enlaces de navegación y CTA. |
| `src/components/layout/Footer.jsx` | Pie de página compartido. |

### Datos y estado compartido

| Archivo | Qué hace |
|---|---|
| `src/context/portfolioContext.js` | Crea el objeto de contexto (solo el contexto). |
| `src/context/PortfolioProvider.jsx` | Hace **una** petición a `/api/portfolio` y comparte el resultado. |
| `src/hooks/usePortfolio.js` | Atajo para que las páginas lean ese contexto. |
| `src/context/chatContext.js` | Crea el contexto del chat. |
| `src/context/ChatProvider.jsx` | Mensajes, envío, reintento, borrado e historial. |
| `src/hooks/useChat.js` | Atajo para que la página del chat use el contexto. |
| `src/context/PortfolioProvider.jsx` | También expone `status`, `error` y `reload` para loader y reintento. |

Los archivos de contexto están separados de los componentes para que el recargado en caliente de Vite (Fast Refresh) funcione bien.

### Servicios del frontend

| Archivo | Qué hace |
|---|---|
| `src/services/apiClient.js` | `fetch` centralizado: URL, timeout y errores legibles. |
| `src/services/portfolioService.js` | Llama a `GET /api/portfolio`. |
| `src/services/chatService.js` | `GET`, `POST` y `DELETE` del chat. |
| `src/services/contactService.js` | `POST /api/contact`. |

### Datos y funciones puras

| Archivo | Qué hace |
|---|---|
| `src/data/navigation.js` | Rutas y etiquetas del menú. |
| `src/data/site.js` | Nombre, iniciales, lema y CTA del header. |
| `src/data/projects.js` | Filtros, paginación y `PROJECTS_PER_PAGE = 10`. |
| `src/data/stack.js` | Selección de las tres tecnologías destacadas, categorías de la propuesta de valor, metadatos de la experiencia laboral y etiquetas del estado de los estudios. |
| `src/data/value.js` | Agrupa la propuesta de valor por categoría. |
| `src/utils/contactValidation.js` | Reglas de validación del formulario. |
| `src/utils/chatSession.js` | UUID anónimo en `localStorage`. |

### Páginas y componentes

| Archivo | Qué hace |
|---|---|
| `src/pages/HomePage.jsx` | Hero, perfiles, métricas, destacados, stack, servicios y CTA. |
| `src/pages/ProjectsPage.jsx` | Filtros, paginación y panel de detalle. |
| `src/pages/StackPage.jsx` | Tres tarjetas de tecnologías (React, Node.js y PostgreSQL), panel de herramientas de IA, timeline laboral y sección de estudios, con badges por perfil. |
| `src/components/stack/ExperienceTimeline.jsx` | Timeline de las 3 experiencias laborales. |
| `src/components/stack/EducationTimeline.jsx` | Timeline de “Estudios y certificaciones” con estado, periodo e institución. |
| `src/components/ui/ProfileBadge.jsx` | Nombre del integrante dueño de una etapa laboral o de un estudio. |
| `src/pages/ChatPage.jsx` | Conversación con el asistente y bloque completo de contacto. |
| `src/pages/ValuePropositionPage.jsx` | Servicios, problemas, beneficios y principios; sin formulario. |
| `src/components/projects/ProjectDetailPanel.jsx` | Panel lateral accesible con foco atrapado. |
| `src/components/chat/ChatComposer.jsx` | Campo de texto, Enter para enviar y contador. |
| `src/components/contact/ContactForm.jsx` | Campos controlados y mensajes de error. |
| `src/components/value/ValueSection.jsx` | Sección reutilizable para servicios, problemas, beneficios y principios. |

### Backend

| Archivo | Qué hace |
|---|---|
| `server/src/server.js` | Arranca Express y escucha en el puerto. |
| `server/src/app.js` | Middlewares, CORS, rutas y manejo de errores. |
| `server/src/config/env.js` | Lee y valida las variables de `server/.env`. |
| `server/src/db/supabase.js` | Crea el cliente privado de Supabase. |
| `server/src/routes/` | Define las URLs de la API. |
| `server/src/controllers/` | Recibe la petición y llama al servicio. |
| `server/src/services/portfolioService.js` | Consulta las seis tablas y traduce a camelCase. |
| `server/src/services/chatService.js` | Historial acotado, caché del prompt, sesión y guardado de mensajes. |
| `server/src/services/geminiService.js` | Llama a Gemini con timeout, 800 tokens de salida y errores controlados. |
| `server/src/prompts/chatPrompt.js` | Convierte el portafolio en texto compacto para el prompt. |
| `server/src/services/contactService.js` | Revalida y guarda el contacto. |
| `server/scripts/check-db.mjs` | Verifica tablas, columnas y conteos. |

### Base de datos

| Archivo | Qué hace |
|---|---|
| `server/db/schema.sql` | Crea las nueve tablas, restricciones, RLS y migraciones. |
| `server/db/seed.sql` | Carga perfiles, proyectos, experiencias, estudios, stack y propuesta de valor. |

## 4. Flujo completo de un dato

Ejemplo real: la foto de un integrante.

```text
Supabase: profiles.avatar_url
  → server/src/services/portfolioService.js: mapProfile()
      avatarUrl: row.avatar_url
  → GET /api/portfolio
  → src/services/apiClient.js: apiRequest()
  → src/context/PortfolioProvider.jsx: setPortfolio(data)
  → src/hooks/usePortfolio.js
  → src/pages/HomePage.jsx
  → <MemberAvatar member={member} />
```

Si `avatar_url` es `null`, `MemberAvatar` muestra las iniciales. Si tiene una URL, muestra la foto. Esa única decisión explica por qué el mismo componente sirve para los dos casos.

## 5. Glosario mínimo

- **JSX**: HTML dentro de JavaScript. React lo convierte en elementos reales.
- **Componente**: función que devuelve JSX. Su nombre empieza con mayúscula.
- **Prop**: dato que un componente recibe desde afuera. Es de solo lectura.
- **Estado (`useState`)**: dato que puede cambiar y hacer que la interfaz se vuelva a dibujar.
- **Hook**: función que empieza con `use` y permite usar estado u otras capacidades de React.
- **`useEffect`**: código que se ejecuta después de dibujar; sirve para cargar datos, escuchar eventos o limpiar.
- **Contexto**: forma de compartir datos sin pasarlos por props en cada nivel.
- **API**: conjunto de rutas HTTP que el frontend puede llamar.
- **Endpoint**: una ruta concreta, por ejemplo `POST /api/chat`.
- **`fetch`**: función del navegador para hacer peticiones HTTP.
- **`async` / `await`**: permite escribir código asíncrono como si fuera secuencial.
- **JSON**: formato de texto para intercambiar datos.
- **CORS**: regla del navegador que permite o bloquea peticiones entre puertos distintos.
- **Variable de entorno**: configuración externa al código; las privadas viven en `server/.env`.
- **RLS**: Row Level Security de PostgreSQL; aquí está activo y sin políticas públicas.
- **Seed**: script SQL que carga datos iniciales.
- **Migración**: cambio de esquema para bases ya creadas (`add column if not exists`).
- **UUID**: identificador único, usado para la sesión anónima del chat.
- **`localStorage`**: almacenamiento pequeño del navegador; aquí solo guarda el UUID.
- **Render**: volver a dibujar la interfaz cuando cambia el estado.
- **Mensaje optimista**: se muestra antes de que el servidor confirme, para que la interfaz responda rápido.

## 6. Si borras esta línea, pasa esto

| Archivo y fragmento | Si se borra o se cambia |
|---|---|
| `src/main.jsx`: `<BrowserRouter>` | Las rutas dejan de funcionar; React Router lanza un error porque no hay router. |
| `src/main.jsx`: `<PortfolioProvider>` | Las páginas que usan `usePortfolio()` reciben `undefined` y fallan. |
| `src/main.jsx`: `<ChatProvider>` | El chat pierde el estado compartido y la conversación se pierde al cambiar de vista. |
| `PortfolioProvider.jsx`: `useEffect(...)` | Nunca se llama a `getPortfolio()`; la app queda en “Cargando…”. |
| `PortfolioProvider.jsx`: `return () => { isActive = false }` | Si la API responde después de desmontar, React intenta actualizar un componente que ya no existe. |
| `PortfolioProvider.jsx`: `[reloadKey]` | El botón “Reintentar” cambia el estado, pero el efecto no se vuelve a ejecutar. |
| `portfolioService.js` (backend): `requireSupabase()` | No hay cliente de base de datos; las consultas fallan. |
| `portfolioService.js` (backend): `Promise.all` | Las consultas se vuelven secuenciales: funciona, pero tarda más. |
| `portfolioService.js` (backend): `if (result.error)` | Los errores de Supabase se tratan como datos válidos y la API responde como si todo estuviera bien. |
| `portfolioService.js`: `avatarUrl: row.avatar_url` | El frontend nunca recibe la foto y siempre muestra iniciales. |
| `portfolioService.js`: `profile: profiles[0] ?? null` | Se rompe la compatibilidad con código que todavía espera un solo perfil. |
| `portfolioService.js`: `.order('sort_order', ...)` | El contenido aparece en orden arbitrario. |
| `chatService.js`: `.eq('session_id', sessionId)` | `readMessages` devolvería mensajes de todas las sesiones: fuga de historial. |
| `chatService.js`: `ensureSession(...)` | Insertar un mensaje puede fallar por la clave foránea de `chat_sessions`. |
| `chatService.js`: `takeRecentConversation(...)` | Se enviaría todo el historial a Gemini y crecería el costo del prompt. |
| `chatService.js`: `HISTORY_LIMIT = 16` y `HISTORY_MAX_CHARS = 6000` | Sin límites, el prompt puede ser enorme y costoso. |
| `chatService.js`: `PROMPT_CACHE_TTL_MS` | Se consultaría Supabase y se reconstruiría el prompt en cada mensaje. |
| `chatPrompt.js`: `compactText(...)` | Cada campo se enviaría completo y el prompt crecería sin control. |
| `chatPrompt.js`: `buildSystemPrompt(portfolio)` | Gemini respondería sin contexto del portafolio y podría inventar. |
| `chatPrompt.js`: `formatProfiles(...)` | El asistente no sabría quiénes son los integrantes ni cómo contactarlos. |
| `geminiService.js`: `GEMINI_API_KEY` leída en el servidor | Si se mueve a una variable `VITE_`, la clave queda visible en el navegador. |
| `apiClient.js`: `fetch(...)` | Ninguna pantalla puede pedir datos. |
| `apiClient.js`: `AbortController` | Una petición colgada puede dejar la interfaz esperando para siempre. |
| `apiClient.js`: `if (!response.ok)` | Un `400` o `500` se trataría como éxito y la interfaz mostraría datos vacíos. |
| `useContactForm.js`: `event.preventDefault()` | El navegador recarga la página al enviar y se pierde el estado. |
| `useContactForm.js`: `validateContactForm(values)` | Se enviarían datos inválidos; el backend igual los rechaza, pero el usuario no ve el error antes. |
| `useContactForm.js`: `submittingRef.current` | Un doble clic puede enviar dos veces el formulario. |
| `useContactForm.js`: `document.getElementById(...).focus()` | El foco no salta al primer campo inválido. |
| `projects.js`: `matchesCategory && matchesTechnology` | Los filtros se ignoran o se combinan mal. |
| `projects.js`: `items.slice(start, start + pageSize)` | Se mostrarían todos los proyectos en una sola página. |
| `projects.js`: `PROJECTS_PER_PAGE = 10` | Se incumple el requisito de diez por página. |
| `projects.js`: `Math.min(Math.max(1, page), totalPages)` | Una página fuera de rango mostraría una lista vacía. |
| `ProjectsPage.jsx`: `useSearchParams()` | El detalle no se podría compartir ni recuperar al recargar. |
| `ProjectDetailPanel.jsx`: `document.body.style.overflow = 'hidden'` | La página de fondo se desplaza detrás del panel. |
| `ProjectDetailPanel.jsx`: `return () => { ... }` | Quedan listeners, scroll bloqueado y el foco no vuelve a la tarjeta. |
| `ProjectDetailPanel.jsx`: `if (event.key === 'Escape')` | El panel solo se cierra con el botón o el fondo. |
| `ChatProvider.jsx`: mensaje optimista | La interfaz espera la respuesta del servidor antes de mostrar el mensaje. |
| `ChatProvider.jsx`: reemplazo por `result.userMessage` | Quedaría un mensaje temporal con id falso en la lista. |
| `ChatProvider.jsx`: `status: 'failed'` | Un envío fallido no tendría botón de reintento. |
| `ChatProvider.jsx`: `clearChatHistory(...)` | Los mensajes reaparecerían al recargar porque siguen en Supabase. |
| `chatSession.js`: `UUID_PATTERN` | Un valor manipulado en `localStorage` llegaría a la API. |
| `Navbar.jsx`: `aria-expanded={isOpen}` | Un lector de pantalla no sabría si el menú está abierto. |
| `ChatMessageList.jsx`: `aria-live` (en `ChatPage`) | Los mensajes nuevos no se anuncian a lectores de pantalla. |
| `HomePage.jsx`: `alt={member.fullName}` | La foto no tendría texto alternativo. |
| `HomePage.jsx`: `member.phone.replace(/[^\d+]/g, '')` | El enlace `tel:` podría incluir espacios o guiones y fallar en algunos teléfonos. |
| `styles/*.css`: `@media` | En móvil, las columnas y el menú se rompen. |

## 7. Preguntas típicas del profesor

**¿Dónde están los datos?**
En Supabase, una base PostgreSQL con nueve tablas. El frontend no la consulta directamente.

**¿Por qué hay un backend si Supabase puede dar los datos?**
Para ocultar la `secret key` y la `GEMINI_API_KEY`, validar en el servidor y centralizar la lógica.

**¿Cómo llega un proyecto desde la base a la pantalla?**
`projects` → `portfolioService` (snake_case a camelCase) → `GET /api/portfolio` → `apiClient` → `PortfolioProvider` → `usePortfolio` → `ProjectsPage` → `ProjectCard`.

**¿Qué pasa si Supabase está caído?**
`unwrap` lanza un error `502 DATABASE_QUERY_FAILED`; `apiClient` lo convierte en un mensaje; la página muestra `ErrorMessage` y el botón “Reintentar”.

**¿Cómo se evita exponer las claves?**
Las claves están en `server/.env`, que no se versiona. El frontend solo conoce `VITE_API_URL`, que es pública.

**¿Cómo se guarda el chat?**
El UUID anónimo vive en `localStorage`; los mensajes viven en `chat_sessions` y `chat_messages`. Al recargar, `ChatProvider` pide `GET /api/chat/:sessionId`.

**¿Cómo se valida el contacto?**
React valida al salir de cada campo y al enviar; Express repite las mismas reglas en `contactService.js` antes de insertar.

**¿Cómo funcionan los filtros?**
`ProjectsPage` guarda dos objetos con `useState`: los filtros en borrador y los aplicados. El formulario solo actualiza el borrador; “Filtrar” copia los valores a los aplicados y “Limpiar filtros” restablece ambos. `filterProjects` es una función pura que recibe la lista y devuelve las coincidencias: la categoría es exacta y la tecnología se busca como texto parcial, sin distinguir mayúsculas.

**¿Cómo se abre el detalle de un proyecto?**
El slug se guarda en la URL (`?proyecto=<slug>`). Así el enlace se puede recargar o compartir.

**¿Por qué hay dos contextos?**
`PortfolioContext` comparte datos remotos entre varias vistas; `ChatContext` necesita estado propio que sobreviva a la navegación.

**¿Qué diferencia hay entre props y estado?**
Las props vienen del componente padre y no se modifican; el estado es interno y cambia con `useState`.

**¿Qué hace `useEffect`?**
Ejecuta código después del render. Aquí se usa para cargar datos, escuchar `Escape` y limpiar listeners.

**¿Por qué no hay TypeScript?**
Es un proyecto académico y el requisito es JavaScript. Los nombres y las validaciones cumplen ese papel.

**¿Por qué no hay tests automatizados?**
El requisito no los pide. La verificación está en `docs/06-pruebas.md` y en las funciones puras de `src/data/projects.js`, que se pueden probar a mano.

**¿Qué falta?**
Los 20 proyectos siguen siendo de ejemplo; la vista Stack muestra tres tarjetas de tecnologías, el panel de IA, las 3 experiencias laborales y los 4 estudios; y falta configurar las URLs de producción. Ver la sección 8.

## 8. Estado real y limitaciones

### Lo que ya funciona

- Dos perfiles reales: Yeison Lara y Bayron Daniel Saldana.
- Avatares reales en Supabase Storage.
- 20 proyectos, 10 por página, selector de categoría, búsqueda libre por tecnología y panel de detalle.
- 21 tecnologías y 13 propuestas de valor; la vista Stack muestra 3 tarjetas destacadas (React, Node.js y PostgreSQL), el panel de IA con ChatGPT, Gemini API y OpenCode, 3 experiencias laborales y los 4 estudios en “Estudios y certificaciones”.
- Cada experiencia laboral y cada estudio tienen `profile_id`; la vista muestra el badge del integrante. Las 3 experiencias laborales y los 4 estudios se renderizan y se envían al chat; los 2 proyectos personales quedan fuera.
- Chat con Gemini, historial persistente y borrado.
- Contacto validado en React y Express, con inserción real.
- Menú móvil, `Escape`, foco atrapado y revisión a 390 px.

### Lo que falta o conviene decidir

1. **Proyectos de ejemplo**: los 20 proyectos siguen marcados como “Proyecto de ejemplo”. Hay que reemplazarlos por proyectos reales.
2. **Atribución**: la migración ya se ejecutó en Supabase y los badges aparecen en la vista real. Los estudios se muestran en su timeline y se envían al contexto del chat.
3. **Producción**: faltan `CLIENT_ORIGIN` y `VITE_API_URL` con las URLs reales.
4. **Modo oscuro**: los tokens existen, pero no se hizo una revisión visual completa.
5. **Texto en primera persona en la base**: varias descripciones de `value_propositions` dicen “Atiendo”, “Construyo”, “Diseño”. La interfaz ya habla en plural; si se quiere coherencia total, hay que reescribir esas descripciones en Supabase.

## 9. Cómo ejecutar y comprobar

```bash
# Terminal 1: API
npm run dev:server

# Terminal 2: interfaz
npm run dev
```

Abrir `http://localhost:5173`. Si aparece “No se pudo conectar con el servidor”, falta la terminal 1: ese mensaje sale de `apiClient.js` cuando `fetch` no encuentra el backend.

Comprobaciones rápidas:

```bash
npm run lint
npm run build
npm --prefix server run db:check
```

`db:check` debe reportar 2 perfiles, 20 proyectos, 5 experiencias, 4 estudios, 21 tecnologías y 13 propuestas. La vista Stack muestra 3 tarjetas de tecnologías, el panel de IA, las 3 experiencias laborales y la sección “Estudios y certificaciones” con los 4 estudios.

## 10. Convenciones del repositorio

- Componentes en `PascalCase`; funciones y variables en `camelCase`; constantes en `UPPER_SNAKE_CASE`.
- Base de datos en `snake_case`; la API traduce a `camelCase`.
- Un archivo por componente y una responsabilidad por archivo.
- Comentarios que explican **por qué**, no lo obvio.
- Sin TypeScript, sin framework de UI y sin CSS modules: JavaScript y CSS tradicional.
- Los secretos solo en `server/.env`; nunca con prefijo `VITE_`.
