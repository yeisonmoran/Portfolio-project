# Pruebas y verificación

No hay framework de tests automatizados. La verificación combina comandos, pruebas manuales de API y una lista de comprobación de interfaz.

## Comandos

```bash
npm run lint
npm run build
npm run dev
npm run dev:server
```

## Fase 1

| Prueba | Resultado |
|---|---|
| Oxlint sin errores ni advertencias | Correcto |
| Build de producción | Correcto |
| `/api/health` sin Supabase | `200`, `database: missing` |
| `/api/portfolio` sin Supabase | `503`, `DATABASE_NOT_CONFIGURED` |
| Rutas principales definidas | Correcto |
| Página 404 | Correcto |
| Navbar responsive | Correcto en 390 px (fase 8) |
| Modo claro/oscuro automático | Tokens implementados; falta revisión visual del modo oscuro |

## Fase 2 — Layout visual

| Prueba | Resultado |
|---|---|
| Header sticky con blur y borde degradado | Implementado |
| Navbar de escritorio con enlaces activos y CTA | Implementado |
| Menú móvil con `aria-expanded` | Correcto: abre, cambia a `true` y cierra (fase 8) |
| Cierre del menú al navegar y con `Escape` | Correcto: `Escape` devuelve `aria-expanded` a `false` (fase 8) |
| Footer de tres columnas que pasa a una en móvil | Correcto en 390 px (fase 8) |
| Enlace “Saltar al contenido” | Implementado |
| Contraste de botones y textos en modo oscuro | Tokens revisados; falta revisión visual del modo oscuro |
| Oxlint sin errores ni advertencias | Correcto |
| Build de producción | Correcto |

## Fase 3 — Stack tecnológico y timeline

| Prueba | Resultado |
|---|---|
| Tres tarjetas de tecnologías (React, Node.js y PostgreSQL) con icono, nombre y descripción | Implementado |
| Selección desde `tech_stack` con `getFeaturedTechnologies` | Implementado |
| Sección independiente de herramientas de IA | Implementado con ChatGPT, Gemini API y OpenCode |
| Timeline con las 3 experiencias laborales | Implementado; sin proyectos personales |
| Timeline de estudios y certificaciones | Implementado con los 4 estudios de `education` (restaurado en la auditoría del 2026-12-07) |
| Leyenda de tipos | Eliminada; todas las etapas son laborales |
| Números de etapa generados con el índice de `map()` | Implementado |
| Logros opcionales renderizados con un segundo `map()` | Implementado |
| Diseño responsive de tarjetas y timeline | Correcto en 390 px (fase 8) |
| Carga desde Supabase con el esquema actualizado | Correcto (fase 8) |
| Oxlint sin errores ni advertencias | Correcto |
| Build de producción | Correcto |

## Fase 4 — Chat con IA

| Prueba | Resultado |
|---|---|
| Componente para escribir mensajes y contador de caracteres | Implementado |
| Botón para enviar y envío con Enter; Shift + Enter para salto de línea | Implementado |
| Mensajes del usuario y del asistente en burbujas diferenciadas | Implementado |
| Mensaje optimista mientras se envía | Implementado |
| Indicador de “escribiendo” con tres puntos animados | Implementado |
| Manejo de errores de red, timeout y errores del backend | Implementado |
| Reintento de un mensaje fallido | Implementado |
| Historial cargado con `GET /api/chat/:sessionId` | Implementado |
| Historial conservado al navegar entre rutas | Correcto: Chat → Proyectos → Chat conservó los 2 mensajes (2026-11-26) |
| Borrado de historial con confirmación y `DELETE` | Correcto: la confirmación vació el historial y la sesión desapareció de Supabase (2026-11-26) |
| `useState`, `useEffect` y `useContext` en el módulo | Implementado |
| Solo el UUID anónimo se guarda en `localStorage` | Implementado |
| Sugerencias de preguntas cuando no hay mensajes | Implementado |
| Desplazamiento automático al último mensaje | Implementado |
| Diseño responsive del chat y del panel lateral | Correcto en 390 px (fase 8) |
| Persistencia real con Supabase y respuestas reales de Gemini | Correcto: envío, respuesta y recarga verificados en la interfaz (fase 8) |
| Oxlint sin errores ni advertencias | Correcto |
| Build de producción | Correcto |

### Pruebas ejecutadas sin credenciales

| Petición | Resultado |
|---|---|
| `GET /api/health` | `200`, `database: missing`, `gemini: missing` |
| `POST /api/chat` con UUID inválido | `400 VALIDATION_ERROR` |
| `POST /api/chat` con mensaje vacío | `400 VALIDATION_ERROR` |
| `POST /api/chat` con mensaje de 2001 caracteres | `400 VALIDATION_ERROR` |
| `POST /api/chat` válido sin Supabase | `503 DATABASE_NOT_CONFIGURED` |
| `GET /api/chat/not-a-uuid` | `400 VALIDATION_ERROR` |
| `DELETE /api/chat/not-a-uuid` | `400 VALIDATION_ERROR` |

## Fase 5 — Formulario de contacto

| Prueba | Resultado |
|---|---|
| Campos de nombre, apellidos, correo, teléfono y descripción | Implementado |
| Todos los campos son obligatorios | Implementado |
| Nombre y apellidos solo con letras, acentos y `ñ`, máximo 20 caracteres | Implementado |
| Correo con formato válido y máximo 160 caracteres | Implementado |
| Teléfono solo con dígitos, entre 7 y 15 | Implementado |
| Descripción entre 10 y 2000 caracteres | Implementado |
| Mensajes de error junto a cada campo | Implementado |
| `aria-invalid`, `aria-describedby` y `role="alert"` en los errores | Implementado |
| El formulario no se envía con datos inválidos | Implementado |
| El foco pasa al primer campo inválido | Implementado |
| `onChange` actualiza el estado y `onBlur` valida el campo | Implementado |
| `onSubmit` valida los cinco campos antes de llamar a la API | Implementado |
| Botón deshabilitado y texto “Enviando…” durante el envío | Implementado |
| Confirmación después de un `201` y limpieza del formulario | Implementado |
| Un error del backend conserva los datos escritos | Implementado |
| Express repite la validación antes de insertar | Implementado |
| Inserción real en `contact_messages` | Correcto: API `201` y envío desde la interfaz (fase 8) |
| Diseño responsive del formulario y las tarjetas | Correcto en 390 px (fase 8) |
| Oxlint sin errores ni advertencias | Correcto |
| Build de producción | Correcto |

### Pruebas ejecutadas sin credenciales

| Petición | Resultado |
|---|---|
| `POST /api/contact` con cuerpo vacío | `400 VALIDATION_ERROR`, nombre obligatorio |
| `POST /api/contact` con nombre `María123` | `400 VALIDATION_ERROR`, solo letras y espacios |
| `POST /api/contact` con nombre de 21 caracteres | `400 VALIDATION_ERROR`, máximo 20 |
| `POST /api/contact` con apellidos `Pérez!` | `400 VALIDATION_ERROR`, solo letras y espacios |
| `POST /api/contact` con correo `correo-invalido` | `400 VALIDATION_ERROR`, correo inválido |
| `POST /api/contact` con teléfono `300ABC1234` | `400 VALIDATION_ERROR`, solo números |
| `POST /api/contact` con teléfono `12345` | `400 VALIDATION_ERROR`, entre 7 y 15 dígitos |
| `POST /api/contact` sin teléfono | `400 VALIDATION_ERROR`, teléfono obligatorio |
| `POST /api/contact` con descripción `Hola` | `400 VALIDATION_ERROR`, mínimo 10 caracteres |
| `POST /api/contact` válido sin Supabase | `503 DATABASE_NOT_CONFIGURED` |

## Fase 6 — Vista de propuesta de valor

| Prueba | Resultado |
|---|---|
| Sección de servicios con tres tarjetas | Implementado |
| Sección de problemas que resuelve | Implementado |
| Sección de tecnologías agrupadas por área | Implementado |
| Sección de beneficios para el cliente | Implementado |
| CTA con enlace al contacto y a proyectos | Implementado |
| Principios de trabajo en una sección propia | Implementado |
| Footer compartido desde `MainLayout` | Implementado |
| `ValueCard` reutilizada por `ValueSection` | Implementado |
| `ValueSection` reutilizada en servicios, problemas y beneficios | Implementado |
| Categorías `service`, `problem`, `benefit` y `principle` en Supabase | Implementado |
| Fallback de filas antiguas sin categoría a `principle` | Implementado |
| Enlaces internos con `scroll-margin-top` | Implementado |
| Logos locales con texto alternativo vacío y nombre visible | Implementado |
| Grillas de una columna en móvil | Implementado |
| Oxlint sin errores ni advertencias | Correcto |
| Build de producción | Correcto |
| Datos reales desde Supabase y revisión visual | Correcto (fase 8) |

### Prueba de agrupación ejecutada

| Caso | Resultado |
|---|---|
| Filtrar servicios, problemas, beneficios y principios | Correcto |
| Fila sin `category` tratada como `principle` | Correcto |
| Categoría desconocida sin resultados | Correcto |

## Pruebas manuales del backend

Con el servidor activo en otra terminal:

```bash
curl http://localhost:3001/api/health
curl http://localhost:3001/api/portfolio
curl -X POST http://localhost:3001/api/chat -H "Content-Type: application/json" -d "{\"sessionId\":\"8b1e0c7a-3f1d-4b6e-9a2c-5d7f8e9a0b1c\",\"message\":\"Hola\"}"
curl http://localhost:3001/api/chat/8b1e0c7a-3f1d-4b6e-9a2c-5d7f8e9a0b1c
curl -X DELETE http://localhost:3001/api/chat/8b1e0c7a-3f1d-4b6e-9a2c-5d7f8e9a0b1c
curl -X POST http://localhost:3001/api/contact -H "Content-Type: application/json" -d "{\"name\":\"María\",\"lastName\":\"Pérez Gómez\",\"email\":\"maria.perez@example.com\",\"phone\":\"3001234567\",\"description\":\"Quiero construir una aplicación web para gestionar pedidos.\"}"
```

Sin `.env`, las peticiones de portafolio, chat y contacto deben devolver `DATABASE_NOT_CONFIGURED`. Con Supabase configurado pero sin `GEMINI_API_KEY`, el chat debe validar y guardar el mensaje, y luego devolver `AI_NOT_CONFIGURED`.

## Pruebas manuales del frontend

1. Abrir `http://localhost:5173`.
2. Recorrer las cinco rutas desde el navbar.
3. Probar el menú móvil a 375 px de ancho.
4. Confirmar que la ruta inexistente muestra la página 404.
5. Con el backend apagado, Inicio debe mostrar el error de conexión y el botón Reintentar.
6. Con el backend activo pero sin Supabase, Inicio debe mostrar el mensaje de base no configurada.
7. Con Supabase configurado, Inicio debe mostrar el nombre y la biografía de muestra.
8. En Chat, sin Supabase, debe aparecer el aviso de historial no disponible y el botón Reintentar.
9. Con Supabase configurado, enviar una pregunta y comprobar el mensaje optimista y el indicador de escritura.
10. Recargar la página y confirmar que la conversación se recupera.
11. Navegar a otra vista y volver: la conversación debe seguir visible.
12. Borrar el historial, cancelar una vez y confirmar el borrado en la segunda.
13. Con el backend apagado, enviar un mensaje debe mostrar el error de conexión y permitir reintentar.
14. En Chat, enviar el formulario vacío: deben aparecer los cinco errores y el foco debe ir al nombre.
15. Escribir un nombre con números y otro de 21 caracteres: el mensaje debe indicar letras o máximo 20.
16. Probar un correo sin formato válido y un teléfono con letras o menos de 7 dígitos.
17. Escribir una descripción de menos de 10 caracteres y comprobar el error.
18. Con Supabase configurado, enviar datos válidos: debe aparecer la confirmación y la fila debe existir en `contact_messages`.
19. Con el backend apagado, enviar datos válidos: debe aparecer el error y el formulario debe conservar lo escrito.
20. Revisar el formulario a 375 px y comprobar que los campos pasan a una columna.
21. Abrir Propuesta de valor y comprobar las secciones de servicios, problemas, tecnologías, beneficios, principios y CTA, sin formulario de contacto.
22. Verificar que las tarjetas de servicios, problemas y beneficios muestran tres elementos cada una.
23. Revisar que las tecnologías aparecen agrupadas por frontend, backend, herramientas e IA, con sus logos.
24. Pulsar “Explorar servicios” y “Hablemos”: deben desplazar a servicios y abrir `/chat#contacto`, respectivamente.
25. Pulsar “Ver proyectos”: debe abrir `/proyectos`.
26. Comprobar que el footer compartido sigue visible al final de la página.
27. Revisar la vista a 980 px y 375 px: el bloque inicial, las tarjetas y el CTA deben apilarse sin desbordarse.
28. Abrir Inicio y comprobar el hero, las cuatro métricas, los proyectos destacados, el stack y los servicios.
29. Pulsar “Ver proyectos” y “Hablemos”: deben navegar a `/proyectos` y a `/chat#contacto`.
30. Abrir un proyecto destacado desde Inicio: debe cargar `/proyectos?proyecto=<slug>` con el panel abierto.
31. En Proyectos, confirmar 10 tarjetas y el texto “20 de 20 proyectos”.
32. Combinar categoría y tecnología; al cambiar un filtro la página debe volver a 1.
33. Ir a la página 2, abrir un detalle y cerrarlo con el botón, con `Escape` y con clic en el fondo.
34. Comprobar que al cerrar el detalle el foco vuelve a la tarjeta que lo abrió.
35. Revisar Inicio y Proyectos a 980 px y 390 px sin desbordamiento horizontal.

## Fase 7 — Inicio y explorador de proyectos

| Prueba | Resultado |
|---|---|
| Inicio con hero, métricas, destacados, stack, servicios y CTA | Implementado |
| `ProjectCard` reutilizada en Inicio y Proyectos | Implementado |
| Catálogo con 10 tarjetas por página | Correcto con datos simulados |
| Filtro por categoría `backend` | 2 de 20 en los datos de prueba |
| Filtro por tecnología `React` | 16 de 20 en los datos de prueba |
| Paginación a la página 2 | 6 tarjetas en los datos de prueba |
| Limpiar filtros vuelve a la página 1 | Correcto |
| Detalle lateral con título y datos del proyecto | Correcto |
| Bloqueo del scroll del `body` al abrir el detalle | Correcto |
| Cierre con `Escape` | Correcto |
| Restauración del scroll y del foco al cerrar | Correcto |
| Enlace profundo `?proyecto=<slug>` | Correcto |
| Vista móvil real de 390 px sin desbordamiento | `documentScrollWidth: 375`, `offenders: []` |
| Oxlint sin errores ni advertencias | Correcto |
| Build de producción | Correcto |
| Prueba con los 20 proyectos reales de Supabase | Correcto (fase 8) |

### Prueba de funciones puras ejecutada

| Caso | Resultado |
|---|---|
| Tecnologías únicas y ordenadas | Correcto |
| Filtro por categoría | Correcto |
| Filtro por tecnología | Correcto |
| Filtros combinados | Correcto |
| Categoría inexistente sin resultados | Correcto |
| Primera y segunda página | Correcto |
| Página fuera de rango ajustada al último valor válido | Correcto |
| Lista vacía con una sola página | Correcto |

### Prueba de interacción ejecutada

Se cargó `/proyectos` en un iframe y se dispararon eventos reales sobre React:

| Acción | Resultado |
|---|---|
| Carga inicial | 10 tarjetas, “20 de 20 proyectos” |
| Seleccionar categoría backend | 2 tarjetas, “2 de 20 proyectos” |
| Limpiar filtros | 10 tarjetas |
| Seleccionar tecnología React | 16 de 20 proyectos |
| Ir a la página 2 | 6 tarjetas, inicia “Sistema de turnos médicos” |
| Abrir detalle de la primera tarjeta | Panel visible con el título correcto |
| Pulsar `Escape` | Panel cerrado y scroll restaurado |

## Fase 8 — Conexión real con Supabase y Gemini

| Prueba | Resultado |
|---|---|
| Secret key de Supabase autentica | Correcto |
| Esquema aplicado en el proyecto | 9 tablas y columnas de migración presentes |
| `db:check` con tablas vacías | Reporta 0 filas y avisa que falta el seed |
| `db:check` con tablas ausentes | Corregido: ahora usa `GET` y detecta el error real |
| Tipos de experiencia del seed | Corregidos a `work` y `personal` |
| `POST /api/contact` válido | `201`, fila creada y eliminada después de la prueba |
| `POST /api/contact` inválido | `400 VALIDATION_ERROR` |
| `POST /api/chat` con Gemini real | `201`, mensaje y respuesta guardados |
| `DELETE /api/chat/:id` | `204`, mensajes eliminados en cascada |
| Modelo `gemini-3.6-flash` | Respuesta correcta en ~3.6 s |
| Modelo `gemini-3.8-flash` | `503 UNAVAILABLE` temporal por saturación |
| CORS para `localhost` y `127.0.0.1` | Configurado |
| `npm run lint` / `npm run build` | Correctos |
| Perfiles reales en el seed | Yeison Lara y Bayron Daniel Saldana |
| `schema.sql` y `seed.sql` ejecutados | Correcto: 9 tablas con contenido |
| `db:check` con el seed cargado | 2 perfiles, 20 proyectos, 4 experiencias, 4 estudios, 20 tecnologías, 13 propuestas |
| `profiles.phone` en la API | `+57 321 503 3494` y `3152567072` |
| `profiles.avatar_url` | Columna verificada; dos URLs reales en Supabase Storage y 2 fotos en Inicio |
| Perfiles en Inicio y en la API | Dos tarjetas, dos avatares y `profiles` con dos elementos |
| Categorías de propuesta de valor | 4 servicios, 3 problemas, 3 beneficios, 3 principios |
| `GET /api/portfolio` con datos reales | Perfiles, timeline, stack y propuestas correctos |
| Inicio con datos reales | Dos nombres, titulares, teléfonos, métricas y 3 destacados |
| Proyectos con datos reales | 10 por página, contador 20 de 20 y detalle por `?proyecto=<slug>` |
| Stack con datos reales | 20 tecnologías, 8 etapas en el timeline (4 experiencias + 4 estudios) y 4 estudios |
| Propuesta de valor con datos reales | Servicio de soporte TI y stack completo |
| Chat con Gemini y contexto real | Responde con la experiencia en Agrícola Himalaya |
| Revisión a 390 px (CDP) | `scrollWidth = 390` sin desbordes en las cinco vistas |
| Caída del backend en desarrollo | Sin stack trace: el proceso se terminó al cerrarse su terminal |

### Prueba de interfaz ejecutada (2026-11-23)

Se usó un navegador Chromium headless (Brave) controlado por CDP contra `http://localhost:5173`, con el backend y Supabase reales.

| Prueba | Resultado |
|---|---|
| Título de la pestaña | `Yeison & Bayron \| Soporte TI y desarrollo web` |
| Inicio con dos perfiles | H1 `Yeison Lara & Bayron Daniel Saldana`, 2 tarjetas y 2 avatares |
| Error de conexión en Inicio | No aparece |
| Ancho de 390 px | `scrollWidth = 390`, `clientWidth = 390` |
| Menú móvil | `aria-expanded` pasa de `false` a `true`; con `Escape` vuelve a `false` |
| Envío de chat | Pregunta real, indicador de escritura y respuesta de Gemini (`OK`) |
| Persistencia del chat | Tras recargar se conservan los 2 mensajes: usuario y asistente |
| Errores de consola o red | Ninguno durante las pruebas |
| Contacto desde la interfaz | Confirmación visible, formulario limpio y fila creada en `contact_messages` |
| Limpieza posterior | La fila de prueba y la sesión de chat de prueba se eliminaron |
| Saturación de Gemini | Un intento recibió `503` temporal; el reintento respondió correctamente |
| Rebase sobre `origin/main` (PR #2) | Sin conflictos; el commit local se reaplicó y quedó 1 adelante |
| Avatares del hero tras el PR #2 | 2 imágenes `HTTP 200`; 170×170 en escritorio y 131×131 a 390 px |
| Respaldo sin foto | El hero usa `getInitials` si `avatar_url` está vacío |
| Footer sin “Construido con” | Correcto; `npm run lint` sin advertencias |

### Auditoría final (2026-11-26)

Se repitió la verificación completa contra el backend y Supabase reales, con un navegador Chromium headless (Brave) controlado por CDP.

| Prueba | Resultado |
|---|---|
| `npm run lint` y `npm run build` | Sin errores ni advertencias |
| `db:check` | 2 perfiles, 20 proyectos, 4 experiencias, 4 estudios, 20 tecnologías, 13 propuestas, 0 contactos y 2 sesiones/5 mensajes de chat |
| `/api/health` | `database: configured`, `gemini: configured` |
| Contrato de `/api/portfolio` | 20 slugs únicos; 10 fullstack, 8 frontend y 2 backend; propuesta 4/3/3/3; experiencias 2 laborales y 2 personales (corregido el 2026-11-28) |
| Proyectos: paginación | Página 1 y página 2 con 10 tarjetas cada una |
| Proyectos: filtros | Frontend = 8; combinado Frontend + React = 6; “Limpiar filtros” vuelve a 20 y a la página 1 |
| Detalle del proyecto | URL `?proyecto=<slug>`, `role="dialog"`, foco inicial en cerrar, `Escape` cierra, restaura el foco y quita el parámetro; el enlace directo abre el proyecto correcto |
| Stack | 20 tecnologías, 4 estudios y 8 etapas (2 laborales, 2 personales, 4 académicas) con las 3 entradas de la leyenda |
| Propuesta de valor | 4 servicios, 3 problemas, 3 beneficios, 3 principios y 20 tecnologías |
| Formulario vacío | 5 errores, foco en `contact-name`, `aria-invalid` en los 5 campos y ninguna petición a `/api/contact` |
| 390 px | `scrollWidth = clientWidth` en Inicio, Proyectos, Stack, Chat y Propuesta de valor; el menú móvil abre y cierra con `Escape` |
| Chat: cambio de ruta | Una sesión temporal con 2 mensajes se mantuvo al navegar Chat → Proyectos → Chat |
| Chat: borrado desde la interfaz | La confirmación vació el historial y la sesión temporal desapareció de Supabase; la limpieza dejó los conteos originales |
| Contacto y chat por API | Contacto inválido `400`, válido `201` y fila eliminada; chat `201` con respuesta real, `GET` con 2 mensajes, `DELETE 204` y borrado verificado |
| Errores de consola o red | Ninguno durante la auditoría |

### Ciclo de vida de los servidores de desarrollo

Los dos servidores se ejecutan en terminales separadas y no se reinician solos si su terminal se cierra. Esa es la causa más común de que la API “desaparezca” mientras el frontend sigue respondiendo.

Cómo distinguir un cierre de terminal de un fallo real:

| Señal | Cierre de terminal | Fallo de la aplicación |
|---|---|---|
| Log del backend | Termina en `API disponible...` sin líneas adicionales | Stack trace, `Error`, `EADDRINUSE` o timeout |
| Puerto 3001 | Queda libre | Puede seguir ocupado o a medias |
| Eventos de Windows | Sin registros de `node` | Puede registrar el fallo |
| Frontend | Vite puede seguir en 5173 | `npm run dev` también habría fallado |

En Windows, cerrar la consola que aloja a Node termina el proceso con código `1` sin imprimir nada. El código `4` de la shell de Vite no significa que el frontend esté caído: su proceso puede haber quedado vivo y seguir sirviendo en `http://localhost:5173`.

Los mensajes `Change detected in ...` y `Restarting ...` son normales: `node --watch-path=src` vigila solo `server/src`, así que reinicia al guardar un archivo del backend y no reacciona a cambios en `node_modules`. Cada reinicio debe terminar con `API disponible en http://localhost:3001/api`.

Comprobación rápida:

```powershell
# ¿El backend responde y tiene credenciales?
Invoke-RestMethod http://127.0.0.1:3001/api/health

# ¿Quién escucha en el puerto?
Get-NetTCPConnection -LocalPort 3001 -State Listen
```

Si el backend no responde, vuelve a iniciarlo con `npm run dev:server` y revisa el log de esa terminal. En producción se usa `npm start` en `server/`, que arranca sin watcher; si el proceso debe sobrevivir al cierre de la sesión, conviene un gestor de procesos como `pm2`.

### Pendiente para cerrar la fase

- Configurar `CLIENT_ORIGIN` y `VITE_API_URL` para producción.
- Revisar visualmente el modo oscuro.
- Ejecutar `server/db/schema.sql` en Supabase y revisar los badges de atribución en `/stack`.

## Atribución por perfil — 2026-11-28

La migración se validó en un PostgreSQL embebido temporal (PGlite) antes de tocar Supabase. Se partió de un esquema antiguo con las 8 filas reales, sin `profile_id`, y se ejecutó el `schema.sql` actualizado.

| Prueba | Resultado |
|---|---|
| Migración desde esquema antiguo | 4 experiencias y 4 estudios recibieron `profile_id` correctamente |
| Yeison Lara | Agrícola Himalaya, By Marnin Mokeup (proyecto personal), IE Normal Superior la Inmaculada y UNIAJC 7.° |
| Bayron Daniel Saldana | Suprapack, el proyecto personal de la API, Instituto Ser Internacional Diamante y UNIAJC 6.° |
| Distribución del timeline | 2 experiencias laborales, 2 proyectos personales y 4 etapas académicas |
| Variante real “Institutto Ser Internacional Diamante” | También recibe `profile_id = 2`; la migración no corrige ni reescribe el texto |
| Columna obligatoria | `information_schema` reporta `is_nullable = NO` en ambas tablas |
| Claves foráneas | `experiences_profile_id_fkey` y `education_profile_id_fkey` creadas |
| Idempotencia | `schema.sql` se ejecutó dos veces sin errores |
| Seed | 2 perfiles, 20 proyectos, 4 experiencias, 4 estudios, 20 tecnologías y 13 propuestas; 0 filas sin perfil |
| Insert sin `profile_id` | Rechazado por la restricción `not null` |
| UI con `profileId` simulado sobre los datos reales | 4 estudios y 8 etapas, cada uno con el badge correcto; 390 px sin desbordamiento y sin errores de consola |
| UI antes de migrar (backend real) | 8 etapas, 4 estudios y 20 tecnologías; 0 badges y sin errores de consola |
| `npm run lint` y `npm run build` | Sin errores |
| `db:check` contra Supabase | Pendiente de ejecutar `schema.sql` en la base real |
| Badges en `/stack` | Pendiente de la migración en Supabase |

La atribución inicial se corrigió con la información del equipo: Yeison también es dueño de IE Normal Superior la Inmaculada y de By Marnin Mokeup (que es un proyecto, no una experiencia laboral), mientras que el proyecto personal de la API pertenece a Bayron. La corrección no modificó ningún texto: agregó la relación con `profiles` y cambió `experiences.type` de By Marnin a `personal`. Las dos filas de UNIAJC son válidas porque una pertenece a cada integrante.

## Limpieza de textos internos — 2026-12-07

| Prueba | Resultado |
|---|---|
| Chat sin panel “Cómo funciona” | La vista muestra solo la conversación, el compositor y el aviso de IA; sin pasos de React/Express/Gemini ni referencias a `localStorage` o `server/.env` |
| Contacto sin “Qué ocurre al enviar” | El formulario conserva validación, confirmación y errores; se retiró la explicación de React/Express/Supabase |
| Estados vacíos | Muestran “Muy pronto habrá…” en lugar de pedir cargar el seed o editar tablas |
| Mensaje de conexión | “No se pudo conectar con el servidor. Intenta de nuevo en unos minutos.”; no menciona comandos locales |
| Copy de Inicio, Proyectos, Stack, Tecnologías e IA | Describe el trabajo del equipo, no la interfaz ni la arquitectura |
| Clases CSS sin uso | Se eliminaron `chat-aside`, `chat-info-card`, `chat-steps`, `contact-process`, `home-hero__panel-note`, `chat-composer__hint` y `chat-composer__suggestions-label` |
| Build de producción | CSS 49.33 kB (antes 51.58 kB) y JS 314.49 kB (antes 318.49 kB); `npm run lint` y `npm run build` sin errores |

## Herramientas de IA y tercera experiencia — 2026-12-07

| Prueba | Resultado |
|---|---|
| `tech_stack` de IA | ChatGPT (19), Gemini API (20) y OpenCode (21); se eliminó “Diseño de prompts” |
| Iconos | `public/tech/chatgpt.svg` y `public/tech/opencode.svg`; se eliminó `prompt.svg` |
| Experiencias laborales | 3: Servicios freelance, Agrícola Himalaya y Suprapack |
| Timeline | En la primera iteración se ordenaron 9 etapas; después se limitó a las 3 experiencias laborales y se retiraron los estudios |
| Atribución | Servicios freelance pertenece a Yeison (`profile_id = 1`); las demás filas conservan su dueño |
| `db:check` | 2 perfiles, 20 proyectos, 5 experiencias, 4 estudios, 21 tecnologías y 13 propuestas |
| Aplicación en Supabase | Script temporal insertó ChatGPT, OpenCode y Servicios freelance, actualizó Gemini API y el orden; se eliminó después de verificar |
| Seed | Reproduce los mismos conteos y el mismo orden para una base nueva |

## Ajuste de Stack: solo tecnologías y tres experiencias — 2026-12-07

| Prueba | Resultado |
|---|---|
| Sección de estudios | Eliminada de `StackPage`; ya no se importa `StudyCard` ni se lee `education` en la vista |
| Timeline | Solo se pasan las experiencias con `type === 'work'`: Servicios freelance, Agrícola Himalaya y Suprapack |
| Navegación | El menú y el enlace de Inicio dicen “Stack tecnológico” |
| Inicio | Métricas: 20 proyectos, 21 tecnologías, 3 experiencias y 3 herramientas de IA; se retiró “Estudios” |
| Chat | El contexto del asistente incluye solo las 3 experiencias laborales; se retiró el bloque de estudios |
| Código eliminado | `StudyCard.jsx`, `buildTimeline`, `EDUCATION_STATUS_LABELS`, la leyenda del timeline y los estilos de estudios y tipos no usados |
| Base de datos | Conserva 5 experiencias y 4 estudios; la interfaz muestra 3 experiencias y 0 estudios |
| Build | CSS 47.44 kB y JS 312.53 kB; `npm run lint` y `npm run build` sin errores |

## Bloque de contacto movido a la vista de chat — 2026-12-07

| Prueba | Resultado |
|---|---|
| Navegación | “Chat IA” se reemplazó por “Chat”; la página se identifica como “Chat de conversación” |
| Vista `/chat` | Contiene la conversación con el asistente y el bloque completo de contacto (introducción “Hablemos de tu proyecto” + formulario) bajo `#contacto` |
| Vista `/propuesta-de-valor` | Ya no renderiza `ContactForm` ni el bloque de contacto; conserva servicios, problemas, tecnologías, beneficios, principios y CTA |
| Principios de trabajo | Se movieron a una sección propia (`ValueSection` con `tone="principle"`) |
| Enlaces | Inicio, header, `ValueCta` y `ValueSpotlight` apuntan a `/chat#contacto` |
| Anclas | `MainLayout` hace scroll a la sección cuando la URL trae `hash` |
| CSS | El bloque de contacto se reutiliza en la vista de chat; se retiraron los estilos que quedaron sin uso en la propuesta de valor |
| Build | CSS 46.78 kB y JS 312.57 kB; `npm run lint` y `npm run build` sin errores |

## Stack con tres tarjetas — 2026-12-07

| Prueba | Resultado |
|---|---|
| Sección de tecnologías | Exactamente tres tarjetas: React, Node.js y PostgreSQL |
| Imágenes | `/tech/react.svg`, `/tech/node.svg` y `/tech/postgresql.svg` desde `public/tech/` |
| Selección de datos | `getFeaturedTechnologies` busca los nombres en `tech_stack` y conserva descripción e icono |
| Herramientas de IA | Panel conservado con ChatGPT, Gemini API y OpenCode |
| Timeline | Solo las 3 experiencias laborales: Servicios freelance, Agrícola Himalaya y Suprapack |
| Fuera de la vista | Categorías agrupadas, estudios y proyectos personales |
| Código eliminado | Estilos `.tech-groups` y `.tech-group`, ya sin uso |
| Base de datos | Conserva 21 tecnologías, 5 experiencias y 4 estudios |
| Build | CSS 46.52 kB y JS 312.38 kB; `npm run lint` y `npm run build` sin errores |

## Pruebas de regresión

Estas pruebas se conservan para repetirlas después de cada cambio. `✓` significa que ya se ejecutó; lo demás sigue pendiente.

### Propuesta de valor

- ✓ `GET /api/portfolio` devuelve `category` en cada elemento de `valuePropositions`.
- ✓ Se muestran 4 servicios, 3 problemas, 3 beneficios y 3 principios desde Supabase.
- ✓ El stack se carga desde `tech_stack` y los logos de `public/tech/` se ven.
- ✓ Los enlaces internos funcionan con el header sticky.
- ✓ La vista muestra los principios en una sección propia y no renderiza el formulario de contacto.
- ✓ La vista se revisó en escritorio y 390 px.

### Stack

- ✓ `GET /api/portfolio` entrega las 21 tecnologías y la vista toma solo React, Node.js y PostgreSQL.
- ✓ Las tres tarjetas muestran su logo local y su descripción.
- ✓ El panel de IA conserva ChatGPT, Gemini API y OpenCode con sus logos.
- ✓ El timeline conserva las 3 experiencias laborales.
- ✓ “Estudios y certificaciones” muestra los 4 estudios con institución, título, periodo y estado.
- Pendiente: revisión visual de las tres tarjetas y de los dos timelines en escritorio y 390 px.

### Proyectos

- ✓ `GET /api/portfolio` devuelve los 20 proyectos.
- ✓ La primera página muestra 10 y la segunda los otros 10.
- ✓ Los filtros funcionan con las categorías reales y la búsqueda libre por tecnología (coincidencia parcial sin distinguir mayúsculas).
- ✓ “Filtrar” aplica el formulario y “Limpiar filtros” restablece ambos campos y vuelve a la página 1.
- ✓ El detalle abre el proyecto correcto.
- ✓ `npm --prefix server run db:check` confirma las nueve tablas y los conteos.
- Pendiente: validar que los enlaces de demo o repositorio de cada proyecto sean reales.

### Chat

- ✓ El historial se carga al entrar.
- ✓ Recargar la página conserva la conversación.
- ✓ Enviar un mensaje produce una respuesta real de Gemini.
- ✓ Borrar el historial desde la UI: la sesión temporal desapareció de Supabase.
- ✓ Cambiar de vista y volver al chat: el estado y los mensajes siguen vivos.
- ✓ El formulario de contacto aparece en la misma vista y el ancla `/chat#contacto` desplaza hasta él.
- Pendiente: probar manualmente timeout, error 429 y fallo de red.

### Contacto

- ✓ La confirmación aparece solo después de un `201`.
- ✓ `last_name` y `phone` llegan a la base con los valores escritos.
- ✓ La fila se revisó en Supabase con estado `new` y se eliminó después de la prueba.
- ✓ El formulario se revisó a 390 px.
- Pendiente: simular un fallo de Supabase y confirmar el `502` sin perder lo escrito.

### Accesibilidad

- ✓ El menú móvil expone `aria-expanded` y cierra con `Escape`.
- ✓ Las etiquetas y los errores están asociados a los campos.
- Pendiente: recorrido completo con teclado.
- Pendiente: `aria-current` en la ruta activa.
- Pendiente: contraste en modo oscuro.
- Pendiente: respeto a `prefers-reduced-motion`.

## Auditoría estricta de requisitos — 2026-12-07

| Prueba | Resultado |
|---|---|
| Estudios en Stack | `EducationTimeline` renderiza los 4 estudios con estado “Completado” o “En curso”, periodo, institución y descripción |
| Estudios en el chat | El prompt incluye “ESTUDIOS Y CERTIFICACIONES” con los 4 registros y el dueño de cada uno |
| Filtro de categoría | `select` con “Todas las categorías”, `frontend`, `backend` y `fullstack` |
| Filtro de tecnología | Campo de texto libre con `datalist`; acepta coincidencias parciales como `react`, `post` o `NODE` |
| Botones de filtros | `Filtrar` envía el formulario; `Limpiar filtros` restablece los valores aplicados |
| Prueba de funciones puras | 7 casos correctos: sin filtros, categoría, `react`, `post`, `NODE`, sin coincidencias y filtros combinados |
| Tarjetas de proyecto | Muestran título, resumen, categoría, año y tecnologías (máximo 4 + “+N”) |
| Detalle de proyecto | Panel con título, resumen, descripción, categoría, año, destacado, tecnologías, aportes principales y enlaces cuando existen |
| `maxLength` del contacto | Nombre y apellidos 20, correo 160, teléfono 15, descripción 2000 |
| Optimización del prompt | Recorte por campo, máximo 3 logros por experiencia, 6000 caracteres de historial y caché de 120 s |
| Verificación del prompt | 10 701 caracteres, secciones `INTEGRANTES`, `PROYECTOS`, `EXPERIENCIAS`, `ESTUDIOS Y CERTIFICACIONES`, `STACK` y `PROPUESTA`, 63 líneas de contexto y ChatGPT presente |
| `db:check` | 2 perfiles, 20 proyectos, 5 experiencias, 4 estudios, 21 tecnologías, 13 propuestas y todas las filas atribuidas |
| Lint y build | `npm run lint` y `npm run build` sin errores; CSS 47.10 kB y JS 314.66 kB |
