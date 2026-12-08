# Guion de sustentación

## Orden sugerido de la demo

1. **Inicio:** presentar a los dos integrantes, sus avatares y explicar que los datos vienen de Supabase.
2. **Proyectos:** mostrar los 20 registros, el selector de categoría, la búsqueda libre por tecnología con “Filtrar”/“Limpiar filtros”, las 10 tarjetas por página y el sidebar de detalle.
3. **Stack tecnológico:** explicar las tres tarjetas (React, Node.js y PostgreSQL), el panel de IA (ChatGPT, Gemini API y OpenCode), las 3 experiencias laborales y la sección “Estudios y certificaciones”.
4. **Chat de conversación:** hacer una pregunta sobre un proyecto, mostrar que el historial se conserva y enviar el formulario de contacto que está en la misma vista.
5. **Propuesta de valor:** recorrer servicios, problemas, tecnologías, beneficios, principios y CTA; recordar que el formulario de contacto vive en el chat.
6. **Documentación:** abrir `docs/` y mostrar la bitácora, el esquema SQL, la matriz de pruebas y la guía del código (`08-guia-del-codigo.md`).

## Relación con los requisitos

| Requisito | Dónde se demuestra |
|---|---|
| 1. React y JavaScript | Stack del frontend y todos los componentes. |
| 2. Componentes reutilizables | `components/ui`, tarjetas, filtros, formularios. |
| 3. Props | Páginas que pasan datos y callbacks a componentes. |
| 4. `useState` | Filtros, formulario de contacto, chat y menú móvil. |
| 5. `useEffect` | Carga del portafolio, scroll entre rutas y chat. |
| 6. `useContext` | `PortfolioContext` y `ChatContext`. |
| 7. Arreglos y objetos | Registros de la base, filtros y mensajes. |
| 8. Funciones y eventos | Handlers de filtros, paginación, sidebar, chat y formulario. |
| 9. Promesas y asincronía | Servicios con `fetch`, backend y consultas a Supabase. |
| 10. 20 proyectos | `server/db/seed.sql` y `GET /api/portfolio`. |
| 11. 10 por página | `PROJECTS_PER_PAGE` y `paginateItems` en `src/data/projects.js`; `Pagination` en la vista. |
| 12. Dos filtros | Categoría (`select`) y tecnología (texto libre) en `ProjectFilters`, combinados con `filterProjects`; “Filtrar” aplica y “Limpiar filtros” restablece. |
| 13. Sidebar de detalles | `ProjectDetailPanel` con `role="dialog"`, foco inicial, trampa de foco, `Escape` y URL `?proyecto=<slug>`; muestra los ocho atributos del proyecto. |
| 14. Timeline de 3 experiencias | `ExperienceTimeline` en Stack: muestra las 3 experiencias laborales (Servicios freelance, Agrícola Himalaya y Suprapack). `EducationTimeline` muestra los 4 estudios en “Estudios y certificaciones”. Los proyectos personales no se renderizan. |
| Stack tecnológico | `StackPage`, `TechnologyCard`, `getFeaturedTechnologies` y los SVG de `public/tech/`; muestra tres tarjetas (React, Node.js y PostgreSQL) y el panel de IA. |
| 15. API de IA | `geminiService` en el backend. |
| 16. Historial del chat | `chat_sessions` y `chat_messages` en Supabase. |
| 17. Formulario validado | `ContactForm`, `FormField`, `useContactForm`, `contactValidation` y `POST /api/contact`, dentro de la vista de chat. |
| 18. Propuesta de valor | `ValuePropositionPage`, `ValueSection`, `ValueCard`, `ValueTechSection` y `ValueCta`. |
| Dos perfiles | `profiles` con Yeison Lara y Bayron Daniel Saldana; `HomePage` los muestra con avatar o iniciales. |

## Puntos técnicos para explicar

- **Por qué Express:** oculta las claves de Supabase y Gemini, valida los datos y centraliza la lógica.
- **Por qué Supabase:** PostgreSQL gratuito, editor SQL, panel de administración y RLS.
- **Por qué la base es la fuente única:** evita mantener 20 proyectos duplicados en el frontend y el backend.
- **Cómo se agrupa la propuesta de valor:** `value_propositions.category` separa servicios, problemas, beneficios y principios; `ValueSection` filtra y reutiliza `ValueCard`, mientras las tecnologías vienen de `tech_stack`.
- **Por qué hay componentes reutilizables:** una sola tarjeta y una sola sección sirven para tres bloques distintos; los datos cambian, la presentación no se duplica.
- **Cómo funciona el explorador:** `ProjectsPage` guarda los filtros en borrador y los aplicados con `useState`; `useMemo` evita recalcular filtros y páginas; `filterProjects` (coincidencia parcial por tecnología, sin distinguir mayúsculas) y `paginateItems` son funciones puras y comprobables.
- **Cómo se comparte el detalle:** el slug viaja en `?proyecto=<slug>`; al abrir una tarjeta se actualiza la URL y `ProjectDetailPanel` se monta con el proyecto encontrado. Así el enlace se puede recargar o compartir.
- **Cómo se cierra el panel:** el componente registra `Escape`, bloquea el scroll del `body`, enfoca el botón de cierre y devuelve el foco a la tarjeta al desmontarse.
- **Cómo se comprueba la base:** `npm --prefix server run db:check` consulta las nueve tablas, verifica columnas de migraciones y cuenta los proyectos.
- **Por qué dos contextos:** los datos del portafolio se comparten entre vistas; el chat necesita estado propio y persistente.
- **Por qué el historial está en la base:** sobrevive a recargas y permite recuperar la misma sesión en ese navegador, sin depender de los mensajes en memoria.
- **Por qué el chat usa estado global:** `ChatProvider` sigue montado al cambiar de vista y conserva la conversación; solo el UUID de sesión se persiste en `localStorage`.
- **Cómo se evita exponer la API Key:** el navegador llama a `/api/chat`; Express lee `GEMINI_API_KEY` de `server/.env` y hace la petición a Gemini.
- **Cómo se controlan los tokens:** el prompt recorta cada campo a un límite propio, el historial se queda con los últimos 16 mensajes y un máximo de 6000 caracteres, el prompt del sistema se cachea 120 segundos y Gemini se limita a 800 tokens de salida.
- **Cómo se maneja un fallo:** `apiClient` traduce errores de red y timeout; el backend devuelve códigos como `AI_TIMEOUT`, `AI_RATE_LIMITED` o `DATABASE_NOT_CONFIGURED`, y la interfaz ofrece reintentar.
- **Por qué la service role key no va al frontend:** permitiría saltarse RLS y expondría toda la base.
- **Cómo funciona la validación del contacto:** React valida al salir del campo y al enviar; Express repite las mismas reglas antes de insertar. El backend es la fuente de verdad.
- **Qué hace `onChange`:** cada input es controlado; el evento actualiza `values` con `[event.target.name]` y borra el error del campo cuando corresponde.
- **Qué hace `onSubmit`:** recibe el evento, ejecuta `preventDefault()`, valida los cinco campos, enfoca el primero inválido y solo entonces llama a `POST /api/contact`.
- **Por qué se usa `noValidate`:** desactiva los globos nativos del navegador para mostrar mensajes propios, accesibles y consistentes con el diseño.
- **Qué pasa si falla el envío:** el estado pasa a error, se muestra el mensaje del backend y los datos permanecen en el formulario para reintentar.
- **Qué hacer si preguntan por el código:** abrir `docs/08-guia-del-codigo.md`; tiene el mapa de archivos, el glosario, el flujo de un dato y la tabla “si borras esta línea, pasa esto”.
- **Por qué no hay streaming inicialmente:** primero se valida el flujo completo, el guardado y los errores; después se optimiza la experiencia.

## Aclaraciones antes de presentar

- Los 20 proyectos siguen siendo datos de ejemplo. Decirlo con claridad si el profesor pregunta por alguno.
- Los datos reales de los dos perfiles, las 3 experiencias laborales, los 4 estudios, las 21 tecnologías y las 13 propuestas de valor ya están cargados en Supabase. La base conserva proyectos personales, pero el timeline laboral no los muestra; los estudios sí se muestran en “Estudios y certificaciones”. De las 21 tecnologías, Stack solo destaca tres tarjetas: React, Node.js y PostgreSQL; las tres de IA (ChatGPT, Gemini API y OpenCode) se mantienen en su panel.
- Ejecutar `npm --prefix server run db:check` y confirmar: 2 perfiles, 20 proyectos, 5 experiencias, 4 estudios, 21 tecnologías y 13 propuestas. La vista Stack muestra 3 tarjetas de tecnologías, el panel de IA, 3 experiencias laborales y 4 estudios.
- Revisar Inicio, Proyectos, Stack, Chat y Propuesta de valor en escritorio y a 390 px antes de la demo.
- Probar los filtros, la paginación y el cierre del panel lateral con `Escape`.
- Probar un envío real del formulario y confirmar la fila en Supabase antes de la demo.
- Verificar que Supabase no esté pausado.
- Comprobar que `GEMINI_API_KEY` esté configurada y que `/api/health` muestre `gemini: configured`.
- Tener el backend y el frontend activos en terminales separadas.
- No mostrar claves en pantalla ni en el repositorio.
- Tener preparada una pregunta de ejemplo para el chat.
- Si la base aún no tiene `profile_id`, ejecutar `server/db/schema.sql` en Supabase antes de la demo y repetir `db:check`.
- Si preguntan de quién es cada etapa del timeline: cada experiencia laboral tiene `profile_id`; la vista muestra el badge con el nombre y el asistente también lo usa. Yeison aparece en Servicios freelance y Agrícola Himalaya; Bayron en Suprapack. Los estudios y proyectos personales siguen en la base, pero no se muestran.
- Varias descripciones de `value_propositions` están en primera persona porque vienen de la base; la interfaz habla en plural. Se puede mencionar como mejora pendiente.
