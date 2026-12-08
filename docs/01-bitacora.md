# Bitácora de desarrollo

## 2026-11-10 — Fase 0: análisis y arquitectura

- Se analizaron los 18 requisitos del proyecto.
- Se definió una aplicación full stack con React, Express y Supabase.
- Se descartó duplicar el contenido en un módulo `shared/`: la base de datos es la fuente única.
- Se decidió usar React Router por las cinco vistas con URL propia.
- Se definieron dos contextos: `PortfolioContext` para datos remotos y `ChatContext` para el chat.
- Se acordó que el backend sea el único que consulte Supabase y Gemini.

## 2026-11-10 — Fase 1: base del proyecto

### Estructura

- Se creó la carpeta `server/` con un `package.json` independiente.
- Se organizaron `components`, `context`, `data`, `hooks`, `pages`, `services`, `styles` y `utils`.
- Se eliminaron los archivos del template que quedaron sin uso: `App.css`, `index.css`, imágenes de Vite y el sprite `icons.svg`.

### Base de datos

- Se creó `server/db/schema.sql` con nueve tablas, restricciones, índices, trigger de sesiones y RLS activado.
- Se creó `server/db/seed.sql` con 20 proyectos, 3 experiencias, 2 estudios, 14 tecnologías y 3 propuestas de valor.
- Los datos personales y las experiencias están marcados como ejemplos para reemplazarlos por información real.

### Backend

- Se configuró Express con CORS, JSON limitado y manejo centralizado de errores.
- Se agregó el cliente de Supabase, que solo se crea si existen las variables de entorno.
- Se implementaron `GET /api/health` y `GET /api/portfolio`.
- El servidor arranca sin credenciales y devuelve un error controlado si se consulta el portafolio sin configurar la base.

### Frontend

- Se agregó React Router y se crearon las cinco rutas principales más la página 404.
- Se creó `MainLayout` con navbar responsive, footer, enlace para saltar al contenido y scroll al cambiar de ruta.
- Se creó `PortfolioProvider` para cargar el portafolio una sola vez.
- Se crearon páginas provisionales para cada vista, con estados de carga y error en Inicio.
- Se crearon estilos base con variables, modo claro/oscuro automático, layout, componentes y páginas.

### Verificación

- `npm run lint`: sin errores ni advertencias.
- `npm run build`: compilación correcta.
- `GET /api/health`: responde `200` con `database: missing` cuando no hay `.env`.
- `GET /api/portfolio`: responde `503 DATABASE_NOT_CONFIGURED` mientras no se configure Supabase.

### Pendientes

- Crear el proyecto real en Supabase y ejecutar `schema.sql` y `seed.sql`.
- Copiar `server/.env.example` a `server/.env` y completar las credenciales.
- Verificar `GET /api/portfolio` con datos reales.
- Continuar con la Fase 2: explorador de proyectos, filtros, paginación y sidebar.

### Incidencias resueltas

- Oxlint advirtió sobre `setState` síncrono dentro de un efecto y sobre Fast Refresh al exportar el hook y el provider desde el mismo archivo. Se separaron el contexto, el provider y el hook.
- Oxlint también advirtió por el uso de `new Date()` durante el render y por un efecto innecesario en el navbar. Ambos casos se corrigieron.

## 2026-11-10 — Fase 2: interfaz visual del layout

### Componentes

- Se separó `Header` de `Navbar`. `Header` es el contenedor visual y el dueño del estado del menú móvil; `Navbar` es un componente controlado que recibe `items`, `cta`, `isOpen`, `onToggle` y `onNavigate`.
- `Footer` recibió props para reutilizarse: `brand`, `items` y `technologies`. No contiene enlaces ni datos personales hardcodeados.
- `MainLayout` compone `Header`, `Outlet` y `Footer`, y entrega la identidad del sitio y los elementos de navegación mediante props.
- Se creó `src/data/site.js` para centralizar la identidad provisional, el CTA del header y las tecnologías del footer.

### Diseño

- Header sticky con fondo translúcido, desenfoque, borde inferior degradado y marca con inicial.
- Navbar de escritorio con cinco enlaces, estado activo y CTA “Hablemos”.
- Menú móvil a partir de 900 px, con icono animado, `aria-expanded`, cierre al navegar y cierre con `Escape`.
- Footer oscuro de tres columnas con marca, descripción, navegación y etiquetas de tecnologías; pasa a dos y luego a una columna.
- Se añadieron transiciones sutiles, `scroll-padding-top` para el header sticky y un enlace visible para saltar al contenido.
- Se separaron los colores de acento para texto de los colores sólidos de fondo, para mantener el contraste en modo oscuro.

### Verificación

- `npm run lint`: sin errores ni advertencias.
- `npm run build`: compilación correcta.
- La revisión visual en navegador queda pendiente para comprobar el menú móvil y el footer en distintos anchos.

### Pendientes

- Revisar visualmente el layout en escritorio y en 375 px.
- Implementar el contenido de Inicio: hero, biografía y timeline de tres experiencias.
- Después, continuar con el explorador de proyectos, filtros, paginación y sidebar.

## 2026-11-10 — Fase 3: stack, estudios y timeline

### Modelo de datos

- Se agregó `experiences.type` con los valores `work`, `personal` y `education`.
- Se agregó `tech_stack.icon` para guardar la ruta del SVG de cada tecnología.
- El esquema incluye `alter table ... add column if not exists` para actualizar bases creadas antes de esta fase.
- El seed quedó con tres experiencias: prácticas de soporte técnico, portafolio personal y formación en aplicaciones web con IA.
- No se inventaron nombres de empresas ni de instituciones: se usan las etiquetas genéricas “Prácticas profesionales” y “Formación académica”.

### Frontend

- `StackPage` consume `techStack`, `education` y `experiences` desde `PortfolioContext`.
- `TechnologyCard` muestra icono, nombre y descripción.
- `StudyCard` muestra periodo, estado, título, institución y descripción.
- `ExperienceTimeline` muestra las tres etapas con un color y una etiqueta por tipo.
- Se creó `src/data/stack.js` con las categorías, los tipos de experiencia y las etiquetas de estado.
- Se crearon 14 SVG locales en `public/tech/` para evitar depender de imágenes externas.

### Timeline

- La lista se construye con `experiences.map()`.
- Cada elemento recibe la clase `timeline-item--work`, `timeline-item--personal` o `timeline-item--education`.
- El número de cada etapa se genera con `String(index + 1).padStart(2, '0')`.
- Los logros se renderizan con un segundo `map()` y solo aparecen si el arreglo tiene elementos.

### Verificación

- `npm run lint`: sin errores ni advertencias.
- `npm run build`: compilación correcta.
- La vista requiere ejecutar el esquema y el seed actualizados en Supabase para mostrar datos reales.

### Pendientes

- Completar el nombre real de la empresa de prácticas y de la institución académica.
- Configurar Supabase y ejecutar `schema.sql` y `seed.sql`.
- Revisar visualmente las tarjetas y el timeline en escritorio y móvil.
- Implementar el contenido de Inicio y, después, el explorador de proyectos.

## 2026-11-10 — Fase 4: chat con inteligencia artificial

### Flujo

- `ChatPage` compone el compositor, la lista de mensajes, el indicador de escritura y un panel que explica el recorrido React → Express → Gemini.
- `ChatProvider` está montado en `main.jsx` para conservar la conversación al navegar entre rutas.
- El servicio del frontend centraliza `GET`, `POST` y `DELETE`; el `POST` usa un timeout de 45 segundos.
- La API key de Gemini se lee solo en `server/.env`. El navegador nunca la recibe.

### Estado y componentes

- `ChatProvider` usa `useState` para los mensajes, el estado del historial, los errores y los indicadores de envío y borrado.
- `useEffect` carga el historial al iniciar y cuando se pulsa Reintentar.
- `useContext` expone el estado mediante `useChat()`; los componentes no llaman directamente a la API.
- `ChatComposer` controla el borrador con `useState`, valida el envío y permite Enter o Shift + Enter.
- `ChatMessage` distingue usuario y asistente, muestra la hora, el estado de envío y el botón de reintento.
- `ChatMessageList` recorre los mensajes con `map()`.
- `ChatTypingIndicator` anuncia el estado de escritura con `role="status"`.
- Cuando no hay mensajes se muestran sugerencias de preguntas y una explicación breve.

### Backend

- `POST /api/chat` valida UUID y longitud, crea la sesión, guarda el mensaje del usuario, carga los últimos 16 mensajes, consulta a Gemini y guarda la respuesta.
- `GET /api/chat/:sessionId` devuelve el historial; `DELETE /api/chat/:sessionId` borra la sesión en cascada.
- `geminiService` usa `fetch` nativo, la cabecera `x-goog-api-key` y un timeout de 30 segundos.
- Los errores de autenticación, cuota, timeout, respuesta vacía y red se traducen a códigos controlados.
- El prompt incluye perfil, proyectos, experiencias, estudios, stack y propuesta de valor.

### Persistencia y errores

- Solo el UUID anónimo se guarda en `localStorage`.
- Al enviar se muestra un mensaje optimista; al responder el backend se reemplaza por el registro real.
- Si falla el envío, el mensaje queda marcado y se puede reintentar.
- Si falla la carga del historial, se muestra un aviso con Reintentar.
- El borrado pide confirmación en la propia interfaz antes de llamar al endpoint.

### Verificación

- `npm run lint`: sin errores ni advertencias.
- `npm run build`: compilación correcta.
- Sin credenciales se comprobaron `400 VALIDATION_ERROR` para UUID inválido, mensaje vacío y mensaje de 2001 caracteres.
- Una petición válida sin Supabase devolvió `503 DATABASE_NOT_CONFIGURED`.
- Queda pendiente probar con Supabase y Gemini configurados, además de la revisión visual en navegador.

### Pendientes

- Crear `server/.env`, ejecutar el esquema y el seed, y probar el chat real.
- Revisar el diseño del chat en escritorio, tableta y 375 px.
- Implementar el formulario de contacto con validación (completado en la fase 5).
- Completar Inicio, proyectos y propuesta de valor con contenido real.

## 2026-11-10 — Fase 5: formulario de contacto validado

### Formulario y estado

- `ValuePropositionPage` combina las tarjetas de propuesta de valor con `ContactForm`.
- `FormField` es un componente reutilizable para `input` y `textarea`; recibe valor, etiqueta, ayuda, error, eventos y estado de deshabilitado.
- `useContactForm` concentra el estado del formulario: `values`, `errors`, `touched`, `status` y `serverError`.
- `onChange` actualiza el campo correspondiente usando `event.target.name` como clave del objeto de valores.
- `onBlur` marca el campo como tocado y valida solo ese campo, para no mostrar errores antes de que el usuario interactúe.
- `onSubmit` cancela la recarga con `preventDefault()`, valida los cinco campos, enfoca el primero inválido y, si todo está correcto, llama al servicio del backend.
- El formulario usa `noValidate` para desactivar la validación nativa del navegador y mostrar siempre los mensajes propios.
- Los campos tienen `required`, `aria-required`, `aria-invalid` y `aria-describedby` para asociar la ayuda y el error con cada control.

### Reglas de validación

- Nombre y apellidos: obligatorios, solo letras y espacios simples, con acentos y `ñ`, máximo 20 caracteres cada uno.
- Correo: obligatorio, máximo 160 caracteres y formato válido.
- Teléfono: obligatorio y solo dígitos, entre 7 y 15.
- Descripción del proyecto: obligatoria, entre 10 y 2000 caracteres.
- Los mensajes se muestran junto al campo y el botón se deshabilita mientras se envía.
- Al recibir `201` se muestra una confirmación y se limpia el formulario; si falla el backend, se conserva lo escrito y se muestra el error.

### Backend y base de datos

- `POST /api/contact` pasa por `contactController` y `contactService`.
- Express repite todas las reglas antes de insertar; el backend es la fuente de verdad aunque el navegador ya haya validado.
- El insert guarda `name`, `last_name`, `email`, `phone` y `message` en `contact_messages`.
- La respuesta correcta es `201 { id, message: "Mensaje recibido correctamente." }`.
- El esquema agrega `last_name` y `phone`; la migración de compatibilidad usa `add column if not exists` para no romper bases creadas antes de esta fase.
- Un fallo de Supabase se traduce a `502 DATABASE_QUERY_FAILED` sin exponer detalles internos.

### Verificación

- `npm run lint`: sin errores ni advertencias.
- `npm run build`: compilación correcta.
- Sin credenciales se comprobaron respuestas `400 VALIDATION_ERROR` para cuerpo vacío, nombre con números, nombre de 21 caracteres, apellidos con símbolos, correo inválido, teléfono con letras, teléfono corto, teléfono ausente y descripción corta.
- Un envío válido sin Supabase devolvió `503 DATABASE_NOT_CONFIGURED`.
- Queda pendiente comprobar la inserción real en Supabase y la revisión visual del formulario.

### Pendientes

- Crear `server/.env`, ejecutar el esquema actualizado y probar un envío real en `contact_messages`.
- Revisar el formulario en escritorio, tableta y 375 px.
- Completar Inicio y el explorador de proyectos con contenido real.

## 2026-11-10 — Fase 6: vista de propuesta de valor

### Modelo de contenido

- `value_propositions` incorpora `category` con los valores `service`, `problem`, `benefit` y `principle`.
- La migración de compatibilidad agrega la columna, asigna `principle` a las filas existentes y crea la restricción si falta.
- El seed carga 12 elementos: 3 servicios, 3 problemas, 3 beneficios y 3 principios.
- `portfolioService` expone `category` en cada elemento de `valuePropositions`.
- Las tecnologías se toman de `tech_stack`; no se duplican en un módulo de contenido.

### Interfaz

- `ValuePropositionPage` compone el encabezado, el bloque de presentación, las secciones de servicios, problemas, tecnologías y beneficios, el CTA y el contacto.
- `ValueSection` reutiliza `ValueCard` para las tres listas de tarjetas.
- `ValueTechSection` agrupa el stack por frontend, backend, herramientas e IA, con logos locales y fallback de iniciales.
- `ValueSpotlight` presenta el proceso “entender, construir y validar” y enlaces internos.
- `ValueCta` cierra la propuesta con enlaces al formulario y a los proyectos.
- El contacto conserva los principios de trabajo y el formulario validado; el footer sigue viniendo de `MainLayout`.

### Diseño y accesibilidad

- Las secciones usan `aria-labelledby` y cada tarjeta conserva un título `h3`.
- Los enlaces internos apuntan a `#servicios`, `#tecnologias` y `#contacto`, con `scroll-margin-top` para el header sticky.
- Los números y marcas decorativas usan `aria-hidden`.
- Los logos tienen `alt=""` porque el nombre de la tecnología está escrito al lado.
- Las grillas pasan a una columna en móvil; el bloque inicial y el CTA se apilan a partir de 980 px.

### Verificación

- `npm run lint`: sin errores ni advertencias.
- `npm run build`: compilación correcta.
- La agrupación por categorías y el fallback de filas antiguas a `principle` se comprobaron con una prueba de Node.
- Queda pendiente ejecutar el esquema y el seed en Supabase y revisar la vista en navegador.

### Pendientes

- Ejecutar `server/db/schema.sql` y `server/db/seed.sql` actualizados.
- Revisar la página en escritorio, tableta y 375 px.
- Reemplazar los textos de muestra por el contenido definitivo del portafolio.

## 2026-11-10 — Fase 7: Inicio, explorador de proyectos y diagnóstico de base

### Inicio

- `HomePage` presenta el perfil, la titularidad, la biografía, la ubicación y los enlaces profesionales.
- El panel lateral del hero muestra cuatro métricas calculadas con los datos del portafolio: proyectos, tecnologías, experiencias y estudios.
- La sección de proyectos destacados usa `featured` y, si no hay destacados, muestra los primeros tres.
- `ProjectCard` se reutiliza en Inicio con un enlace al detalle mediante `?proyecto=<slug>`.
- Se agregan una muestra del stack, los tres servicios principales con `ValueCard` y un CTA con enlaces al contacto y al chat.

### Explorador de proyectos

- `ProjectsPage` concentra el estado de categoría, tecnología, página y proyecto abierto.
- `src/data/projects.js` contiene funciones puras: `getProjectTechnologies`, `filterProjects`, `paginateItems` y la constante `PROJECTS_PER_PAGE = 10`.
- `ProjectFilters` expone los dos filtros combinables; al cambiarlos, la página vuelve a 1.
- `Pagination` muestra anterior, páginas y siguiente, con `aria-current` en la página activa.
- `ProjectCard` muestra categoría, año, resumen, tecnologías y estado de destacado.
- `ProjectDetailPanel` usa `role="dialog"`, enfoca el cierre, atrapa el foco, bloquea el scroll, cierra con `Escape` o clic en el fondo y restaura el foco.
- El proyecto abierto se guarda en la URL, por lo que el enlace se puede recargar o compartir.

### Diagnóstico de base de datos

- `server/scripts/check-db.mjs` consulta las nueve tablas con la service role key.
- Verifica las columnas agregadas en fases anteriores: `experiences.type`, `tech_stack.icon`, `value_propositions.category`, `contact_messages.last_name` y `contact_messages.phone`.
- Falla con un mensaje claro si faltan tablas, columnas o proyectos.
- Se ejecuta con `npm --prefix server run db:check`.
- Sin `server/.env` el comando responde que faltan las credenciales, como se esperaba.

### Verificación

- `npm run lint`: sin errores ni advertencias.
- `npm run build`: compilación correcta.
- Las funciones de filtros, tecnologías y paginación pasaron una prueba de Node con 20 proyectos simulados.
- La interacción real se probó en un iframe: filtro por categoría, limpieza, filtro por tecnología, página 2, apertura del detalle, bloqueo del scroll y cierre con `Escape`.
- La vista móvil se revisó en un iframe de 390 px: `documentScrollWidth: 375` y sin elementos desbordados.
- Queda pendiente probar con los 20 proyectos reales de Supabase y con las credenciales de Gemini.

### Pendientes

- Crear `server/.env` con `SUPABASE_URL`, `SUPABASE_SECRET_KEY` (o `SUPABASE_SERVICE_ROLE_KEY`) y `GEMINI_API_KEY`.
- Ejecutar `server/db/schema.sql` y `server/db/seed.sql`, y después `npm --prefix server run db:check`.
- Probar el envío real del formulario y la persistencia del chat.
- Reemplazar el perfil, los proyectos y las experiencias de muestra por información real.

## 2026-11-11 — Fase 8: conexión real con Supabase y Gemini

### Credenciales y conexión

- `server/.env` usa la secret key nueva de Supabase (`sb_secret_...`), equivalente a la `service_role` anterior.
- `env.js` acepta `SUPABASE_SECRET_KEY` y mantiene `SUPABASE_SERVICE_ROLE_KEY` como alternativa heredada.
- La secret key autenticó contra el proyecto y el esquema ya existe: las nueve tablas responden y las columnas de las migraciones están presentes.
- La `SUPABASE_PUBLISHABLE_KEY` no se usa: el frontend nunca consulta Supabase directamente.

### Correcciones

- `seed.sql`: las experiencias usaban `type` con valores `Empresa` y `Personal`, que violaban la restricción `work`/`personal`/`education`. Se corrigieron a `work` y `personal`.
- `check-db.mjs`: una consulta `HEAD` devolvía `0 filas` incluso cuando la tabla no existía. Ahora usa una consulta `GET` con `limit(1)` para distinguir tablas ausentes de tablas vacías.
- El timeline incorpora la formación desde `education` como un elemento de tipo `education` cuando no existe una experiencia académica explícita.
- CORS acepta varios orígenes separados por comas; por defecto incluye `localhost` y `127.0.0.1` en desarrollo.
- Gemini: `gemini-2.5-flash` ya no está disponible para cuentas nuevas y `gemini-3.8-flash` puede responder `503` por saturación. Se configuró `gemini-3.6-flash`, que respondió correctamente.
- El backend ahora distingue `AI_MODEL_UNAVAILABLE` y `AI_UPSTREAM_UNAVAILABLE` y adjunta el detalle del proveedor al log interno.

### Verificación

- `npm run lint`: sin errores ni advertencias.
- `npm run build`: compilación correcta.
- `GET /api/health`: `database: configured`, `gemini: configured`.
- `GET /api/portfolio`: `200` con arreglos vacíos porque el seed aún no se ejecuta.
- `POST /api/contact` con datos válidos: `201` e inserción real; el registro de prueba se eliminó.
- `POST /api/contact` con datos inválidos: `400 VALIDATION_ERROR`.
- `POST /api/chat` con Gemini real: `201`, mensaje de usuario y respuesta del asistente guardados; la sesión de prueba se eliminó.
- Borrado de una sesión de chat: `204` y eliminación en cascada de sus mensajes.
- La escritura en `contact_messages` y `chat_*` funciona con la secret key actual.

### Pendientes

- Ejecutar `server/db/seed.sql` en el SQL Editor: la base tiene el esquema, pero todas las tablas están vacías.
- Perfil actualizado con datos reales (Yeison Lara); falta ejecutar el seed y revisar la interfaz.
- Revisar Inicio, Proyectos, Stack, Chat y Propuesta de valor con los 20 proyectos cargados.
- Probar el formulario de contacto desde la interfaz y confirmar la fila en Supabase.
- Revisar el chat desde la interfaz y confirmar que el historial persiste al recargar.
- Configurar `CLIENT_ORIGIN` y `VITE_API_URL` para el dominio de producción antes de desplegar.

## 2026-11-11 — Perfil real y contenido del portafolio

### Cambios

- Perfil actualizado con el nombre, titular, biografía, ubicación, correo y teléfono reales.
- Experiencia principal ajustada a la práctica en Agrícola Himalaya S.A. (mayo 2024 – mayo 2025) con los logros del CV.
- Formación reemplazada por UNIAJC (en curso, 7° semestre) e IE Normal Superior la Inmaculada (2020).
- Stack ampliado con MySQL, Windows, Active Directory, Microsoft 365, GLPI y Redes TCP/IP, con iconos locales.
- Nueva tarjeta de servicio de soporte técnico y mesa de ayuda.
- Identidad del sitio actualizada a Yeison Lara (`src/data/site.js` e `index.html`).
- El perfil ahora incluye `phone`; `schema.sql` agrega la columna y `db:check` la verifica.

### Pendiente

- Ejecutar `schema.sql` y `seed.sql` en Supabase para aplicar la columna `phone` y cargar el contenido.
- Verificar Inicio, Stack, Propuesta de valor y el timeline con los datos reales.

## 2026-11-12 — Seed aplicado y verificación integral

### Cambios

- Se ejecutaron `schema.sql` y `seed.sql` en Supabase; el esquema se recreó desde cero con `profiles.phone`.
- `server/package.json` usa `node --watch-path=src`, así el backend no se reinicia por cambios en `node_modules`.
- El teléfono del perfil se completó en Supabase (`+57 321 503 3494`); el seed ya lo incluye.
- `AGENTS.md` y `docs/06-pruebas.md` reflejan el estado verificado de la fase.
- Se documentó el ciclo de vida de los servidores de desarrollo: cómo distinguir un cierre de terminal de un fallo real y por qué `node --watch-path=src` reinicia el backend.

### Verificación

- `npm --prefix server run db:check`: 1 perfil, 20 proyectos, 3 experiencias, 2 estudios, 20 tecnologías, 13 propuestas y las seis columnas de migración.
- `GET /api/portfolio`: perfil real con teléfono, 20 slugs únicos y categorías 4/3/3/3.
- `POST /api/contact`: `201` con datos válidos (registro de prueba eliminado) y `400 VALIDATION_ERROR` con datos inválidos.
- `POST /api/chat` con Gemini: `201`, respuesta con la experiencia en Agrícola Himalaya, historial de 2 mensajes y borrado `204`.
- CORS correcto para `http://localhost:5173` y `http://127.0.0.1:5173`.
- Navegador headless sobre las cinco vistas: perfil, stack de soporte, timeline de 5 etapas, 2 estudios, 10 proyectos por página y detalle por `?proyecto=<slug>`.
- Emulación CDP a 390 px: `innerWidth`, `clientWidth` y `scrollWidth` iguales a 390, sin elementos desbordados y con el botón de menú visible.
- `npm run lint` y `npm run build`: correctos.

### Pendiente

- Probar contacto y chat desde la interfaz y confirmar la persistencia al recargar.
- Confirmar si las experiencias de By Marnin Mokeup y del proyecto personal son reales, junto con los enlaces de GitHub y LinkedIn.
- Reemplazar los 20 proyectos de ejemplo por proyectos reales.
- Configurar `CLIENT_ORIGIN` y `VITE_API_URL` para producción.

## 2026-11-20 — Segundo perfil y avatar en el esquema

### Cambios

- `profiles` deja de ser una fila única: `schema.sql` elimina el `check (id = 1)` y agrega una migración para bases existentes.
- Nueva columna `profiles.avatar_url`, con migración idempotente.
- `seed.sql` carga los perfiles de Yeison Lara y Bayron Daniel Saldana, con teléfono, GitHub y LinkedIn; antes el seed no incluía el teléfono de Yeison.
- `db:check` verifica `profiles.avatar_url`.
- Documentación de base de datos y API actualizada para el arreglo `profiles` y los avatares.

### Verificación

- `npm --prefix server run db:check`: 2 perfiles, `profiles.avatar_url` presente y el resto de conteos intactos.
- Inicio muestra dos tarjetas de integrante y la API devuelve `profiles` con dos elementos.
- Los avatares están en `null`, así que la interfaz muestra las iniciales.

## 2026-11-23 — Auditoría, legibilidad y verificación de interfaz

### Cambios

- Se revisó el aporte de la rama `feat/perfil-bayron` y se integró con el esquema multipérfil y `avatar_url`.
- Se agregaron comentarios breves y simplificaciones seguras en `HomePage`, `ChatProvider`, `PortfolioProvider`, `apiClient`, `projects.js`, `ProjectDetailPanel`, `chatSession`, `useContactForm`, `chatPrompt`, `portfolioService` y `check-db`.
- `HomePage` extrae `getProfiles` y `MemberAvatar`: las tarjetas del equipo reutilizan el componente y el hero usa el mismo helper `getInitials` cuando falta la foto.
- Textos de interfaz ajustados a plural en Stack, Propuesta de valor y Contacto; las descripciones de `value_propositions` que vienen de la base se dejaron intactas.
- `index.html` actualizado a “Yeison & Bayron” en título y descripción.
- Nuevo `docs/08-guia-del-codigo.md`: mapa de archivos, flujo de un dato, glosario, tabla de líneas críticas y preguntas típicas del profesor.
- `seed.sql` actualizado para reproducir las 4 experiencias y los 4 estudios que ya existen en Supabase, incluida la experiencia de Suprapack y las dos filas de UNIAJC.
- Avatares reales de los dos perfiles cargados en Supabase Storage. Tras integrar el PR #2, el seed incluye sus URLs y corrige las palabras del timeline; si falta una foto, la interfaz muestra las iniciales.
- Se integró el PR #2 (`feat/perfil-bayron`) con rebase sobre `main`. El hero usa el nuevo bloque cuadrado de avatares y conserva `getInitials` como respaldo cuando `avatar_url` está vacío.
- Se retiró del footer la sección “Construido con”, su prop `technologies`, la constante `FOOTER_TECHNOLOGIES` y el CSS que quedó sin uso; así el lint ya no reporta parámetros sin utilizar.
- Se corrigieron finales de línea faltantes en `site.js`, `HomePage.jsx`, `chatPrompt.js`, `portfolioService.js` y `seed.sql`.

### Verificación

- `npm run lint` y `npm run build`: correctos.
- `npm --prefix server run db:check`: 2 perfiles, 20 proyectos, 4 experiencias, 4 estudios, 20 tecnologías, 13 propuestas, 0 contactos y las siete columnas de migración.
- Navegador headless (Brave/CDP) con backend y Supabase reales:
  - Inicio: título `Yeison & Bayron | Soporte TI y desarrollo web`, H1 con los dos nombres, 2 tarjetas y 2 avatares.
  - Hero tras el PR #2: 2 imágenes cargadas (`HTTP 200`, `naturalWidth` 720 y 1280), 170×170 en escritorio y 131×131 a 390 px.
  - Footer sin “Construido con”: correcto, con el aviso de copyright.
  - 390 px: `scrollWidth = 390`; menú móvil con `aria-expanded` de `false` a `true` y cierre con `Escape`.
  - Chat: pregunta real, indicador de escritura y respuesta de Gemini; tras recargar se conservan los 2 mensajes.
  - Contacto: confirmación visible, formulario limpio y fila creada en `contact_messages`.
- La sesión de chat y la fila de contacto de prueba se eliminaron al terminar.

### Pendiente

- Reemplazar los 20 proyectos de ejemplo por proyectos reales.
- Decidir si `experiences` y `education` se asocian a cada integrante con `profile_id`; hoy el timeline es compartido y hay dos filas de UNIAJC. (Resuelto el 2026-11-28: ver la entrada de atribución por perfil.)
- Revisar visualmente el modo oscuro.
- Probar los errores 429, timeout y 502.
- Configurar `CLIENT_ORIGIN` y `VITE_API_URL` para producción.

## 2026-11-26 — Auditoría final contra requisitos

### Verificación

- `npm run lint` y `npm run build` sin errores; `db:check` confirmó 2 perfiles, 20 proyectos, 4 experiencias, 4 estudios, 20 tecnologías, 13 propuestas, `contact_messages` en 0 y el chat en 2 sesiones/5 mensajes.
- API real: `database` y `gemini` configurados; 20 slugs únicos; 10 proyectos fullstack, 8 frontend y 2 backend; propuesta 4/3/3/3; experiencias 3 laborales y 1 personal (corregido después a 2 y 2).
- Proyectos: páginas de 10 y 10; filtro Frontend con 8; combinado Frontend + React con 6; “Limpiar filtros” vuelve a 20 y a la página 1.
- Detalle: abre con `?proyecto=<slug>`, usa `role="dialog"`, enfoca el botón de cierre, `Escape` cierra, restaura el foco a la tarjeta y quita el parámetro; el enlace directo abre el proyecto correcto.
- Stack: 20 tecnologías, 4 estudios y 8 etapas (3 laborales, 1 personal y 4 académicas) con las 3 entradas de la leyenda. Las dos filas de UNIAJC siguen siendo la limitación conocida. (Resuelto el 2026-11-28: cada fila quedó atribuida a su integrante; la distribución se corrigió a 2 laborales y 2 personales.)
- Propuesta de valor: 4 servicios, 3 problemas, 3 beneficios, 3 principios y 20 tecnologías. El envío vacío mostró 5 errores, enfocó `contact-name` y no llamó a `/api/contact`.
- 390 px: `scrollWidth = clientWidth` en Inicio, Proyectos, Stack, Chat y Propuesta de valor; el menú móvil abre y cierra con `Escape`.
- Chat: una sesión temporal con 2 mensajes se mantuvo al navegar Chat → Proyectos → Chat y se borró desde la interfaz con confirmación; la sesión desapareció de Supabase y los conteos volvieron a 2/5.
- Contacto y chat por API: correo inválido `400`, contacto válido `201` y fila eliminada; chat `201` con respuesta real, `GET` con 2 mensajes, `DELETE 204` y borrado verificado.
- Sin errores de consola ni respuestas fallidas en el navegador.

### Pendiente

- Probar manualmente 429, timeout y 502.
- Reemplazar los 20 proyectos de ejemplo por proyectos reales.
- Asociar `experiences` y `education` a cada perfil si se requiere. (Resuelto el 2026-11-28.)
- Revisar el modo oscuro y configurar `CLIENT_ORIGIN`/`VITE_API_URL` para producción.

## 2026-11-28 — README ajustado a la rúbrica

- Se reorganizó `README.md` para incluir explícitamente los cuatro puntos solicitados:
  - descripción de las cinco vistas principales y la página 404;
  - requerimientos funcionales de cada vista y del formulario de contacto;
  - características del frontend, backend, base de datos, chat, contacto, seguridad y documentación;
  - procedimiento numerado de puesta en marcha, verificación y solución de problemas.
- Se documentaron los comandos, las variables de entorno, los conteos esperados y la limitación conocida del timeline compartido.

## 2026-11-28 — Atribución de experiencias y estudios por perfil

- Se agregó `profile_id` a `experiences` y `education` como clave foránea obligatoria a `profiles.id`, con índice por perfil.
- La migración de `schema.sql` es compatible con bases existentes: agrega la columna nullable, rellena las 8 filas conocidas por organización o descripción y después aplica `not null`. El seed incluye valores explícitos.
- Atribución corregida con la información del equipo: Yeison Lara (Agrícola Himalaya, By Marnin Mokeup como proyecto personal, IE Normal Superior la Inmaculada y UNIAJC 7.°) y Bayron Daniel Saldana (Suprapack, el proyecto personal de la API, Instituto Ser Internacional Diamante y UNIAJC 6.°).
- La primera atribución se corrigió: IE Normal Superior la Inmaculada y By Marnin Mokeup pasaron a Yeison, el proyecto personal de la API pasó a Bayron y By Marnin cambió de `work` a `personal` porque es un proyecto.
- El timeline quedó con 2 experiencias laborales, 2 proyectos personales y 4 etapas académicas.
- `GET /api/portfolio` expone `profileId`; si la base aún no tiene la migración, devuelve `null` y la interfaz sigue funcionando.
- Se creó `ProfileBadge` y se muestra el dueño en cada estudio y en cada etapa del timeline. El armado del timeline se extrajo a `buildTimeline` en `src/data/stack.js` para eliminar la mezcla duplicada en `StackPage`.
- El prompt del chat incluye el perfil de cada experiencia y estudio, y una regla para no atribuirlos a la persona equivocada.
- `db:check` exige `experiences.profile_id` y `education.profile_id` y falla si queda alguna fila sin dueño.
- Verificación: `npm run lint` y `npm run build` correctos. El SQL se ejecutó en un PostgreSQL embebido temporal (PGlite) sobre un esquema antiguo con las 8 filas reales: la migración asignó 4 experiencias y 4 estudios correctamente, `schema.sql` se pudo ejecutar dos veces y el seed reprodujo los conteos (2 perfiles, 20 proyectos, 4 experiencias, 4 estudios, 20 tecnologías y 13 propuestas).
- La variante real “Institutto Ser Internacional Diamante” también recibe `profile_id = 2`; la migración no reescribe el texto.
- UI: con un mock que añade `profileId` a los datos reales, los 4 estudios y las 8 etapas muestran el badge correcto a 1280 px y 390 px, sin desbordamiento ni errores de consola. Con el backend real sin migrar, la vista sigue mostrando 8 etapas y 0 badges.
- Pendiente: ejecutar `server/db/schema.sql` en el SQL Editor de Supabase para que la base real devuelva `profileId`; después, `db:check` y la revisión visual de los badges en `/stack`.

## 2026-12-07 — Limpieza de textos internos y optimización

- Se retiró del chat el panel “Cómo funciona” con los pasos React → Express → Gemini y la tarjeta de privacidad técnica; eran explicaciones de implementación, no contenido del portafolio.
- Se eliminó “Qué ocurre al enviar” del formulario de contacto, que describía la validación del cliente, la del servidor y la tabla `contact_messages`.
- Los estados vacíos ya no piden cargar el seed ni editar tablas: muestran un texto neutro (“Muy pronto habrá…”).
- Se quitaron la nota “Datos cargados desde Supabase y servidos por la API de Express”, el atajo de teclado del chat y la etiqueta “Prueba con:”. El mensaje de error de conexión ya no menciona `npm run dev:server`.
- Se reescribieron descripciones de Inicio, Proyectos, Stack, Tecnologías e IA para hablar del trabajo del equipo en lugar de explicar la interfaz o la arquitectura.
- Optimización: se eliminaron los estilos de `chat-aside`, `chat-info-card`, `chat-steps`, `contact-process`, `home-hero__panel-note`, `chat-composer__hint` y `chat-composer__suggestions-label`. El CSS de producción bajó de 51.58 kB a 49.33 kB y el JS de 318.49 kB a 314.49 kB.
- Verificación: `npm run lint` y `npm run build` sin errores.

## 2026-12-07 — Herramientas de IA reales y tercera experiencia

- La categoría `ai` pasó de una sola tarjeta (“Diseño de prompts”) a tres herramientas reales: ChatGPT, Gemini API y OpenCode, con iconos nuevos en `public/tech/` y orden 19–21.
- Se eliminó “Diseño de prompts” de `tech_stack` y se borró `public/tech/prompt.svg`.
- Se agregó la experiencia laboral “Servicios freelance” (Técnico de soporte TI, 2023 / 2024) a nombre de Yeison, para que el timeline muestre tres experiencias laborales.
- El orden quedó: 1 Servicios freelance, 2 Agrícola Himalaya, 3 Suprapack, 4 proyecto personal de la API y 5 By Marnin Mokeup. La formación académica se agregaba al final, para un total de 9 etapas; después la vista se limitó a las 3 experiencias laborales.
- `seed.sql` reproduce los nuevos conteos; la base live se actualizó con un script temporal que se eliminó después de verificar.
- `db:check` confirmó 2 perfiles, 20 proyectos, 5 experiencias, 4 estudios, 21 tecnologías y 13 propuestas, con todas las filas atribuidas.
- Se actualizaron `README.md`, `AGENTS.md` y los documentos 03, 06, 07 y 08 con los nuevos conteos y la atribución de Servicios freelance.

## 2026-12-07 — Stack solo con tecnologías y tres experiencias

- Se eliminó la sección de estudios de `/stack`: la página ahora es solo stack tecnológico, con tecnologías, herramientas de IA y experiencia laboral.
- El timeline se limita a las 3 experiencias con `type = 'work'`: Servicios freelance, Agrícola Himalaya y Suprapack. Los 2 proyectos personales y los 4 estudios siguen en la base, pero no se renderizan.
- Se retiraron `StudyCard.jsx`, `buildTimeline`, `EDUCATION_STATUS_LABELS`, la leyenda del timeline y los estilos de estudios y tipos no usados.
- El menú y el enlace de Inicio pasaron de “Stack y estudios” a “Stack tecnológico”.
- Inicio reemplazó la métrica “Estudios” por “Herramientas IA” y cuenta solo las 3 experiencias laborales.
- El contexto del chat ya solo incluye las 3 experiencias laborales; se retiró el bloque de estudios.
- Verificación: `npm run lint` y `npm run build` sin errores. El CSS bajó a 47.44 kB y el JS a 312.53 kB.
- `db:check` sigue reportando 5 experiencias y 4 estudios en la base; la interfaz muestra 3 y 0 respectivamente.

## 2026-12-07 — Formulario y bloque de contacto en la vista de chat

- La vista `/chat` dejó de llamarse “Chat IA”: el menú ahora dice “Chat” y la página se presenta como “Chat de conversación”.
- El bloque completo de contacto (introducción “Hablemos de tu proyecto” y `ContactForm`) se movió de `ValuePropositionPage` a `ChatPage`; ahora la conversación y el formulario comparten la misma vista, con el ancla `#contacto`.
- `ValuePropositionPage` ya no importa ni renderiza el formulario ni la introducción de contacto. Los principios de trabajo pasaron a una sección propia (`ValueSection` con `tone="principle"`).
- Los enlaces del header, Inicio, `ValueCta` y `ValueSpotlight` apuntan a `/chat#contacto`; `MainLayout` hace scroll a la sección cuando la URL trae `hash`.
- Se conservaron los estilos del bloque de contacto y del formulario, ahora dentro de la vista de chat.
- Verificación: `npm run lint` y `npm run build` sin errores. CSS 46.78 kB y JS 312.57 kB.

## 2026-12-07 — Stack con tres tarjetas

- La vista `/stack` quedó con exactamente tres tarjetas de tecnologías: React, Node.js y PostgreSQL, cada una con su logo local.
- `src/data/stack.js` define `FEATURED_TECHNOLOGY_NAMES` y `getFeaturedTechnologies`, que busca esas tres filas en `tech_stack` para conservar la descripción y el icono de la base. Si falta una, completa la sección con las demás tecnologías disponibles.
- `StackPage` ya no agrupa por categorías, pero conserva el panel independiente de herramientas de IA con ChatGPT, Gemini API y OpenCode, tal como estaba. El timeline mantiene las 3 experiencias laborales.
- Se eliminaron solo los estilos `.tech-groups` y `.tech-group`, que quedaron sin uso; los estilos `.ai-panel` se conservaron.
- La base conserva las 21 tecnologías, 5 experiencias y 4 estudios; la vista muestra 3 tarjetas principales, 3 herramientas de IA y 3 experiencias.
- Verificación: `npm run lint` y `npm run build` sin errores. CSS 46.52 kB y JS 312.38 kB.

## 2026-12-07 — Auditoría estricta: estudios, filtros libres y control de tokens

Esta entrada reemplaza la decisión anterior de retirar los estudios: el requisito del curso pide un timeline de experiencias laborales **y** estudios/certificaciones.

- Se restauró la sección “Estudios y certificaciones” en `/stack` con `EducationTimeline.jsx`, `EDUCATION_STATUS_LABELS` y estilos propios (incluido el modo oscuro). Muestra los 4 estudios con institución, título, periodo, estado y badge del integrante.
- El filtro de tecnología dejó de ser un `select` cerrado: ahora es un campo de texto libre con `datalist` que acepta coincidencias parciales sin distinguir mayúsculas (`react`, `post`, `NODE`).
- `ProjectFilters` es un formulario con botones “Filtrar” y “Limpiar filtros”. `ProjectsPage` separa los filtros en borrador de los aplicados, así la lista no cambia mientras se escribe; al aplicar, la página vuelve a 1.
- Las tarjetas de proyecto documentan los cinco atributos obligatorios (título, resumen, categoría, año y tecnologías) y el panel de detalle expone los ocho atributos completos, además de demo y repositorio cuando existen.
- El formulario de contacto declara `maxLength` en nombre y apellidos (20), correo (160), teléfono (15) y descripción (2000), además de la validación existente.
- `chatPrompt.js` compacta cada campo con `CONTEXT_LIMITS`, limita los logros a tres por experiencia y agrega “ESTUDIOS Y CERTIFICACIONES” al contexto. `chatService.js` recorta el historial a 16 mensajes y 6000 caracteres, y cachea el prompt 120 segundos. `geminiService.js` baja `maxOutputTokens` a 800.
- Verificación: 7 casos de `filterProjects` correctos; prompt de 10 701 caracteres con todas las secciones y 63 líneas de contexto; `db:check` con 2 perfiles, 20 proyectos, 5 experiencias, 4 estudios, 21 tecnologías, 13 propuestas y atribución completa; `npm run lint` y `npm run build` sin errores (CSS 47.10 kB, JS 314.66 kB).
- Se actualizaron `README.md`, `AGENTS.md` y los documentos 02, 03, 04, 05, 06, 07 y 08 para que las instrucciones de demo y los conteos coincidan con la interfaz actual.

## 2026-12-08 — Corrección CORS cuando Vite cambia de puerto

- Síntoma: con backend y frontend en ejecución, la vista mostraba “No se pudo conectar con el servidor”.
- Causa: quedaban dos procesos de Vite vivos. El puerto 5173 ya estaba ocupado, así que la nueva terminal publicó el frontend en 5174; pero `CLIENT_ORIGIN` solo autorizaba 5173 y el navegador bloqueaba el `fetch` por CORS. `apiClient.js` convierte ese `TypeError` en `CONNECTION_ERROR`.
- Corrección: fuera de producción, Express también acepta `localhost`/`127.0.0.1` en cualquier puerto. En producción manda únicamente `CLIENT_ORIGIN`.
- Corrección secundaria: `server/src/server.js` ahora usa `env.port`, cuyo valor por defecto es 3001, en vez de repetir un `3000` distinto al puerto esperado por el frontend.
- Verificación: `/api/health` respondió 200 y devolvió `Access-Control-Allow-Origin` para 5173, 5174 y 5175; `npm run lint` pasó sin errores.
