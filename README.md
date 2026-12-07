# Portafolio profesional con asistente de IA

Aplicación full stack para presentar el portafolio de Yeison Lara y Bayron Daniel Saldana, explorar proyectos, revisar su trayectoria y conversar con un asistente que responde usando el contenido real del portafolio.

## Stack

- React 19 + Vite 8
- JavaScript y CSS tradicional
- React Router
- Node.js + Express
- Supabase (PostgreSQL)
- Gemini API

## Estructura

```text
src/        Frontend React
server/     API Express independiente
docs/       Documentación del proceso
```

El frontend nunca consulta Supabase ni Gemini directamente. Express es el intermediario y el único que conoce las claves privadas.

## Descripción de las vistas

### Inicio (`/`)

Presenta a los dos integrantes con su foto o sus iniciales, un resumen de las métricas del portafolio, tres proyectos destacados, una muestra del stack, los servicios principales y un CTA final.

**Requerimientos de la vista**

- Mostrar los dos perfiles reales: Yeison Lara y Bayron Daniel Saldana.
- Cargar los datos desde Supabase a través de `GET /api/portfolio`.
- Mostrar métricas de proyectos, tecnologías, experiencias laborales y herramientas de IA.
- Reutilizar `ProjectCard` para los proyectos destacados y enlazar al detalle con `?proyecto=<slug>`.
- Mostrar una muestra del stack, máximo tres servicios y botones hacia Proyectos y Chat (con el formulario de contacto).
- Mostrar estados de carga y error con opción de reintentar.

### Proyectos (`/proyectos`)

Muestra el catálogo completo en tarjetas reutilizables. Permite combinar dos filtros, navegar entre páginas y abrir el detalle de cada proyecto en un panel lateral.

**Requerimientos de la vista**

- Mostrar los 20 proyectos registrados en Supabase.
- Mostrar diez proyectos por página con paginación.
- Filtrar por categoría (`frontend`, `backend`, `fullstack`) y por tecnología.
- Combinar ambos filtros y ofrecer “Limpiar filtros”.
- Mostrar el contador de resultados y un estado vacío cuando no haya coincidencias.
- Abrir el detalle en un panel con `role="dialog"`, foco inicial, trampa de foco, cierre con `Escape`, botón de cierre y clic fuera.
- Guardar el proyecto abierto en la URL con `?proyecto=<slug>` para recargar o compartir el enlace.
- Restaurar el foco a la tarjeta cuando se cierra el panel.

### Stack tecnológico (`/stack`)

Reúne tres tarjetas principales de tecnologías, las herramientas de IA y la experiencia laboral en un timeline.

**Requerimientos de la vista**

- Mostrar exactamente tres tarjetas de tecnologías: React, Node.js y PostgreSQL.
- Seleccionarlas de `tech_stack` con `getFeaturedTechnologies`, conservando la descripción de la base.
- Mantener el panel independiente de herramientas de IA con ChatGPT, Gemini API y OpenCode.
- Usar los logos locales de `public/tech/` y mostrar iniciales si falta un icono.
- Mostrar un timeline con las 3 experiencias laborales: Servicios freelance, Agrícola Himalaya y Suprapack.
- Numerar las etapas y renderizar los logros cuando existan.
- Mostrar en cada etapa el badge con el nombre del integrante al que pertenece (`profile_id`).
- Mantener la vista estable si la base aún no tiene `profile_id`: en ese caso el badge simplemente no se muestra.
- No renderizar estudios, proyectos personales ni formación académica.

> Atribución: Yeison Lara aparece en Servicios freelance y Agrícola Himalaya; Bayron Daniel Saldana aparece en Suprapack. El timeline deja fuera los proyectos personales y los estudios, aunque sus filas siguen en la base de datos.

### Chat de conversación (`/chat`)

Permite conversar con un asistente que responde con el contenido del portafolio y, en la misma vista, enviar el formulario de contacto. La conversación se guarda en Supabase y se recupera al volver a la vista.

**Requerimientos de la vista**

- Enviar mensajes con el botón o con Enter; Shift + Enter agrega un salto de línea.
- Mostrar el mensaje del usuario de forma inmediata y el indicador de “escribiendo”.
- Llamar a `POST /api/chat`; Express es el único que consulta a Gemini.
- Cargar el historial con `GET /api/chat/:sessionId` y conservarlo en Supabase.
- Guardar solo el UUID anónimo de la sesión en `localStorage`.
- Mantener la conversación al navegar entre rutas.
- Permitir reintentar un mensaje fallido y limpiar el historial con confirmación.
- Mostrar sugerencias cuando la conversación está vacía y errores controlados si faltan credenciales o falla la red.
- Incluir el bloque completo de contacto (introducción y formulario) debajo de la conversación, con el ancla `#contacto` para los enlaces externos.

#### Formulario de contacto

Solicita nombre, apellidos, correo, teléfono y descripción del proyecto. React valida al salir de cada campo y al enviar; Express repite las mismas reglas antes de insertar en `contact_messages`.

**Requerimientos del formulario**

- Los cinco campos son obligatorios.
- Nombre y apellidos: solo letras, acentos y `ñ`, máximo 20 caracteres.
- Correo: formato válido, máximo 160 caracteres.
- Teléfono: solo dígitos, entre 7 y 15.
- Descripción: entre 10 y 2000 caracteres.
- Mostrar los errores junto a cada campo, con `aria-invalid`, `aria-describedby` y `role="alert"`.
- Enfocar el primer campo inválido y no llamar a la API si hay errores.
- Mostrar la confirmación solo después de un `201` y conservar los datos si falla el envío.

### Propuesta de valor (`/propuesta-de-valor`)

Presenta los servicios, los problemas que resuelve el equipo, las tecnologías, los beneficios, los principios de trabajo y un CTA.

**Requerimientos de la vista**

- Agrupar `value_propositions` por `category`: `service`, `problem`, `benefit` y `principle`.
- Mostrar 4 servicios, 3 problemas, 3 beneficios y 3 principios.
- Mostrar las 21 tecnologías de `tech_stack` agrupadas por área.
- Reutilizar `ValueSection`, `ValueCard` y `ValueTechSection` para no duplicar la presentación.
- Incluir un CTA que lleva al formulario de contacto del chat.
- No incluir el formulario de contacto: vive en la vista de chat.

### Página 404 (`*`)

Cualquier ruta desconocida muestra un mensaje claro y un enlace para volver al inicio.

**Requerimientos de la vista**

- Informar que la ruta no existe o fue movida.
- Mantener el layout del sitio.
- Ofrecer un botón “Volver al inicio”.

## Características de las partes del sistema

### Frontend

- React 19 con componentes funcionales y JSX.
- React Router para las cinco vistas principales y la página 404.
- `PortfolioProvider` carga `GET /api/portfolio` una sola vez y comparte los datos mediante `usePortfolio`.
- `ChatProvider` conserva la conversación al cambiar de ruta y expone las acciones con `useChat`.
- Componentes reutilizables en `src/components/`: tarjetas, filtros, formularios, badges, paginación y feedback.
- `ProfileBadge` muestra el integrante al que pertenece cada estudio o etapa del timeline; si falta `profileId`, no renderiza nada.
- CSS tradicional organizado en `global.css`, `layout.css`, `components.css` y `pages.css`.
- Diseño responsive y accesible: enlace para saltar al contenido, etiquetas asociadas, foco visible, cierre con `Escape` y menú móvil con `aria-expanded`.

### Backend

- Express 5 en un paquete independiente dentro de `server/`.
- Rutas, controladores y servicios separados por responsabilidad.
- CORS limitado a los orígenes configurados en `CLIENT_ORIGIN`.
- Límite de 100 KB para el cuerpo JSON.
- Validación de contacto y chat antes de consultar la base o Gemini.
- Manejo centralizado de errores con códigos como `VALIDATION_ERROR`, `DATABASE_NOT_CONFIGURED`, `AI_TIMEOUT` y `AI_RATE_LIMITED`.
- Timeout de 30 segundos para Gemini y de 45 segundos para el `POST` del chat en el navegador.

### Base de datos

- Supabase PostgreSQL es la única fuente de contenido.
- Nueve tablas: `profiles`, `projects`, `experiences`, `education`, `tech_stack`, `value_propositions`, `contact_messages`, `chat_sessions` y `chat_messages`.
- `experiences.profile_id` y `education.profile_id` son claves foráneas obligatorias a `profiles`; permiten atribuir cada etapa y estudio a un integrante.
- `server/db/schema.sql` crea el esquema, las columnas de compatibilidad y la migración de atribución.
- `server/db/seed.sql` carga los perfiles, proyectos, experiencias, estudios, tecnologías y propuestas con el dueño de cada etapa.
- `npm --prefix server run db:check` verifica las tablas, las columnas agregadas, la atribución completa y los conteos.
- El backend usa la secret key; el navegador nunca consulta Supabase directamente.

### Chat de conversación

- Gemini responde con un prompt construido a partir del portafolio.
- El prompt incluye el nombre del integrante al que pertenece cada experiencia laboral.
- El backend envía los últimos 16 mensajes como contexto.
- La conversación se guarda en `chat_sessions` y `chat_messages`.
- La interfaz conserva la sesión con un UUID anónimo en `localStorage`.
- Los errores de cuota, autenticación, timeout y respuesta vacía se traducen a mensajes controlados.

### Formulario de contacto

- Validación doble: React en el navegador y Express en el servidor.
- Los mensajes se guardan en `contact_messages` con estado `new`.
- La confirmación solo aparece después de un `201`.
- Si falla el envío, los datos permanecen en el formulario para reintentar.

### Seguridad

- `SUPABASE_SECRET_KEY` (o `SUPABASE_SERVICE_ROLE_KEY`) y `GEMINI_API_KEY` viven solo en `server/.env`.
- Ninguna clave privada usa el prefijo `VITE_`.
- El frontend solo conoce la URL pública de la API.
- `server/.env` no se sube al repositorio.
- No se crean políticas públicas de Supabase porque el cliente nunca accede directamente.

### Documentación

- `docs/01-bitacora.md`: cambios y decisiones por fase.
- `docs/02-arquitectura.md`: capas y flujo general.
- `docs/03-base-de-datos.md`: tablas, columnas y datos.
- `docs/04-api.md`: contrato de los endpoints.
- `docs/05-ia.md`: flujo del chat y manejo de errores.
- `docs/06-pruebas.md`: matriz de pruebas y evidencias.
- `docs/07-guion-sustentacion.md`: relación con los requisitos y guion de la demo.
- `docs/08-guia-del-codigo.md`: mapa de archivos, glosario y líneas críticas para principiantes.

## API

| Método | Ruta | Estado |
|---|---|---|
| `GET` | `/api/health` | Implementado |
| `GET` | `/api/portfolio` | Implementado |
| `POST` | `/api/contact` | Implementado |
| `GET` | `/api/chat/:sessionId` | Implementado |
| `POST` | `/api/chat` | Implementado |
| `DELETE` | `/api/chat/:sessionId` | Implementado |

El contrato completo está en `docs/04-api.md`.

## Requisitos del entorno

- Node.js 20.19 o superior
- npm
- Un proyecto de Supabase
- Una API key de Gemini
- Un navegador moderno

## Procedimiento para colocar en funcionamiento

### 1. Clonar e instalar

```bash
git clone https://github.com/yeisonmoran/Portfolio-project.git
cd Portfolio-project

# Dependencias del frontend
npm install

# Dependencias del backend
npm --prefix server install
```

### 2. Crear los archivos de entorno

```bash
# Frontend
cp .env.example .env.local

# Backend
cp server/.env.example server/.env
```

En Windows, se pueden crear los archivos manualmente con el contenido de los `.env.example`.

### 3. Configurar Supabase

1. Crear un proyecto en Supabase.
2. En el SQL Editor, ejecutar `server/db/schema.sql`. El script es idempotente y aplica las migraciones pendientes, incluida la atribución por perfil.
3. En una base nueva, ejecutar `server/db/seed.sql` para cargar los datos. Si la base ya tiene contenido real, no hace falta volver a ejecutar el seed.
4. Completar en `server/.env`:

```text
SUPABASE_URL=https://tu-proyecto.supabase.co
SUPABASE_SECRET_KEY=tu-secret-key
```

Supabase llama **secret key** a la clave privada nueva (`sb_secret_...`). Si el proyecto aún usa el formato anterior, también se acepta `SUPABASE_SERVICE_ROLE_KEY`.

La secret key es privada. No debe llevar el prefijo `VITE_` ni subirse al repositorio.

### 4. Configurar Gemini

Completar en `server/.env`:

```text
GEMINI_API_KEY=tu-api-key
GEMINI_MODEL=gemini-3.6-flash
```

Sin esta clave, el portafolio y el formulario siguen funcionando, pero el chat muestra un error controlado.

### 5. Verificar la base de datos

```bash
npm --prefix server run db:check
```

El resultado esperado es:

```text
✓ profiles: 2 filas
✓ projects: 20 filas
✓ experiences: 4 filas
✓ education: 4 filas
✓ tech_stack: 20 filas
✓ value_propositions: 13 filas
✓ contact_messages: 0 filas
✓ chat_sessions: 0 filas
✓ chat_messages: 0 filas
✓ experiences.profile_id
✓ education.profile_id
✓ experiences.profile_id asignado en todas las filas
✓ education.profile_id asignado en todas las filas
✓ Base de datos lista para el portafolio.
```

Los conteos de `contact_messages` y del chat pueden variar si ya se hicieron envíos o conversaciones reales.

### 6. Ejecutar la aplicación

Abrir dos terminales:

```bash
# Terminal 1: frontend
npm run dev

# Terminal 2: backend
npm run dev:server
```

- Frontend: `http://localhost:5173`
- API: `http://localhost:3001/api`
- Salud del backend: `http://localhost:3001/api/health`

El backend se detiene si cierras su terminal; Vite puede seguir respondiendo. Los reinicios por cambios en `server/src` los hace `node --watch-path=src` y son normales.

### 7. Comprobar el funcionamiento

1. Abrir `http://localhost:5173`.
2. Verificar que Inicio muestre los dos perfiles y las métricas.
3. Entrar a Proyectos y probar los filtros, la paginación y el detalle.
4. Revisar Stack tecnológico: tres tarjetas (React, Node.js y PostgreSQL) con sus logos, el panel de IA (ChatGPT, Gemini API y OpenCode), 3 experiencias laborales y ninguna sección de estudios.
5. Abrir el chat: enviar una pregunta y, en la misma vista, enviar el formulario de contacto con datos válidos.
6. Confirmar que `/api/health` responda:

```json
{
  "status": "ok",
  "database": "configured",
  "gemini": "configured"
}
```

### Si algo falla

| Síntoma | Causa probable | Solución |
|---|---|---|
| `/api/health` muestra `database: missing` | Faltan o son incorrectas `SUPABASE_URL` y la secret key | Revisar `server/.env` |
| Las rutas de datos responden `503 DATABASE_NOT_CONFIGURED` | El backend no tiene credenciales de Supabase | Completar `server/.env` y reiniciar el backend |
| “No se pudo conectar con el servidor” | El backend está detenido | Ejecutar `npm run dev:server` |
| `db:check` falla por tablas, columnas o atribución | No se ejecutó el esquema actualizado | Ejecutar `server/db/schema.sql`; en una base nueva, luego `server/db/seed.sql` |
| El chat responde con error de IA | Falta `GEMINI_API_KEY` o se agotó la cuota | Revisar la clave y el estado de Gemini |
| El puerto 3001 está ocupado | Otro proceso usa el puerto | Cambiar `PORT` y ajustar `VITE_API_URL` |
| El frontend llama a la URL equivocada | `VITE_API_URL` no coincide con la API | Revisar `.env.local` |

## Comandos

| Comando | Función |
|---|---|
| `npm run dev` | Servidor de desarrollo de Vite. |
| `npm run dev:server` | API Express con recarga automática. |
| `npm run lint` | Oxlint sobre el frontend y el backend. |
| `npm run build` | Build de producción del frontend. |
| `npm run preview` | Sirve el build de producción. |
| `npm --prefix server run db:check` | Verifica tablas, columnas y conteos en Supabase. |

No hay framework de tests automatizados. La verificación se documenta en `docs/06-pruebas.md`.

## Datos de muestra

El seed incluye los dos perfiles reales de Yeison Lara y Bayron Daniel Saldana, 20 proyectos de ejemplo, 21 tecnologías y 13 tarjetas de propuesta de valor. La vista Stack muestra solo 3 tarjetas destacadas (React, Node.js y PostgreSQL) de esas 21 y conserva el panel con ChatGPT, Gemini API y OpenCode. También conserva 5 experiencias (3 laborales y 2 proyectos personales) y 4 estudios, pero la vista Stack solo renderiza las 3 experiencias laborales y no muestra estudios. Los proyectos siguen identificados como ejemplos y deben reemplazarse por proyectos reales antes de presentar el portafolio.

En la base actual, los dos perfiles tienen avatar en Supabase Storage y el seed incluye esas URLs. Si un perfil no tuviera foto, la interfaz muestra sus iniciales. En un proyecto de Supabase nuevo hay que subir las imágenes o dejar `avatar_url` en `null`.

La atribución de las experiencias laborales se contrastó con el historial de Git y con la información del equipo; no se modificó el contenido original:

| Integrante | Experiencias laborales |
|---|---|
| Yeison Lara | Servicios freelance; Agrícola Himalaya |
| Bayron Daniel Saldana | Suprapack |

Los proyectos personales y los estudios siguen en la base, pero ya no se renderizan en Stack ni se envían al contexto del chat. En una base existente, ejecutar de nuevo `server/db/schema.sql` agrega `profile_id`, asigna las filas históricas y exige el valor para las futuras.

## Documentación

- [Guía del código para principiantes](docs/08-guia-del-codigo.md)
- [Arquitectura](docs/02-arquitectura.md)
- [Base de datos](docs/03-base-de-datos.md)
- [API](docs/04-api.md)
- [Integración con IA](docs/05-ia.md)
- [Pruebas](docs/06-pruebas.md)
- [Guion de sustentación](docs/07-guion-sustentacion.md)
