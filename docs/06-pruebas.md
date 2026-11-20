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
| Navbar responsive | Pendiente de revisión visual |
| Modo claro/oscuro automático | Pendiente de revisión visual |

## Fase 2 — Layout visual

| Prueba | Resultado |
|---|---|
| Header sticky con blur y borde degradado | Implementado |
| Navbar de escritorio con enlaces activos y CTA | Implementado |
| Menú móvil con `aria-expanded` | Implementado, pendiente prueba manual |
| Cierre del menú al navegar y con `Escape` | Implementado, pendiente prueba manual |
| Footer de tres columnas que pasa a una en móvil | Implementado, pendiente prueba manual |
| Enlace “Saltar al contenido” | Implementado |
| Contraste de botones y textos en modo oscuro | Tokens revisados, pendiente revisión visual |
| Oxlint sin errores ni advertencias | Correcto |
| Build de producción | Correcto |

## Fase 3 — Stack, estudios y timeline

| Prueba | Resultado |
|---|---|
| Tarjetas de tecnologías con icono, nombre y descripción | Implementado |
| Agrupación por frontend, backend y herramientas | Implementado |
| Sección independiente de herramientas de IA | Implementado |
| Tarjeta de estudios con periodo, estado y descripción | Implementado |
| Timeline con tres experiencias y tipos diferenciados | Implementado |
| Leyenda de tipos laboral, personal y académico | Implementado |
| Números de etapa generados con el índice de `map()` | Implementado |
| Logros opcionales renderizados con un segundo `map()` | Implementado |
| Diseño responsive de tarjetas y timeline | Pendiente de revisión visual |
| Carga desde Supabase con el esquema actualizado | Pendiente de configurar Supabase |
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
| Historial conservado al navegar entre rutas | Implementado |
| Borrado de historial con confirmación y `DELETE` | Implementado |
| `useState`, `useEffect` y `useContext` en el módulo | Implementado |
| Solo el UUID anónimo se guarda en `localStorage` | Implementado |
| Sugerencias de preguntas cuando no hay mensajes | Implementado |
| Desplazamiento automático al último mensaje | Implementado |
| Diseño responsive del chat y del panel lateral | Pendiente de revisión visual |
| Persistencia real con Supabase y respuestas reales de Gemini | Pendiente de configurar `server/.env` |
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
| Inserción real en `contact_messages` | Pendiente de configurar Supabase |
| Diseño responsive del formulario y las tarjetas | Pendiente de revisión visual |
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
| Principios de trabajo dentro del bloque de contacto | Implementado |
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
| Datos reales desde Supabase y revisión visual | Pendiente de configurar Supabase |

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
14. En Propuesta de valor, enviar el formulario vacío: deben aparecer los cinco errores y el foco debe ir al nombre.
15. Escribir un nombre con números y otro de 21 caracteres: el mensaje debe indicar letras o máximo 20.
16. Probar un correo sin formato válido y un teléfono con letras o menos de 7 dígitos.
17. Escribir una descripción de menos de 10 caracteres y comprobar el error.
18. Con Supabase configurado, enviar datos válidos: debe aparecer la confirmación y la fila debe existir en `contact_messages`.
19. Con el backend apagado, enviar datos válidos: debe aparecer el error y el formulario debe conservar lo escrito.
20. Revisar el formulario a 375 px y comprobar que los campos pasan a una columna.
21. Abrir Propuesta de valor y comprobar las secciones de servicios, problemas, tecnologías, beneficios y CTA.
22. Verificar que las tarjetas de servicios, problemas y beneficios muestran tres elementos cada una.
23. Revisar que las tecnologías aparecen agrupadas por frontend, backend, herramientas e IA, con sus logos.
24. Pulsar “Explorar servicios” y “Hablemos”: deben desplazar a las secciones correspondientes.
25. Pulsar “Ver proyectos”: debe abrir `/proyectos`.
26. Comprobar que el footer compartido sigue visible al final de la página.
27. Revisar la vista a 980 px y 375 px: el bloque inicial, las tarjetas y el CTA deben apilarse sin desbordarse.
28. Abrir Inicio y comprobar el hero, las cuatro métricas, los proyectos destacados, el stack y los servicios.
29. Pulsar “Ver proyectos” y “Hablemos”: deben navegar a `/proyectos` y a la propuesta de valor.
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
| Prueba con los 20 proyectos reales de Supabase | Pendiente de credenciales |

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
| `db:check` con el seed cargado | 2 perfiles, 20 proyectos, 3 experiencias, 2 estudios, 20 tecnologías, 13 propuestas |
| `profiles.phone` en la API | `+57 321 503 3494` y `3152567072` |
| `profiles.avatar_url` | Columna verificada por `db:check`; ambos avatares en `null` |
| Perfiles en Inicio y en la API | Dos tarjetas y `profiles` con dos elementos |
| Categorías de propuesta de valor | 4 servicios, 3 problemas, 3 beneficios, 3 principios |
| `GET /api/portfolio` con datos reales | Perfil, timeline, stack y propuestas correctos |
| Inicio con datos reales | Nombre, titular, teléfono, métricas y 3 destacados |
| Proyectos con datos reales | 10 por página, contador 20 de 20 y detalle por `?proyecto=<slug>` |
| Stack con datos reales | 20 tecnologías, 5 etapas en el timeline y 2 estudios |
| Propuesta de valor con datos reales | Servicio de soporte TI y stack completo |
| Chat con Gemini y contexto real | Responde con la experiencia en Agrícola Himalaya |
| Revisión a 390 px (CDP) | `scrollWidth = 390` sin desbordes en las cinco vistas |
| Caída del backend en desarrollo | Sin stack trace: el proceso se terminó al cerrarse su terminal |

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

- Probar el formulario de contacto desde la interfaz y confirmar la fila en Supabase.
- Probar el chat desde la interfaz, recargar y confirmar que el historial persiste.
- Revisar el menú móvil de forma manual (`aria-expanded`, cierre con `Escape`).
- Configurar `CLIENT_ORIGIN` y `VITE_API_URL` para producción.

## Pruebas futuras

### Propuesta de valor — pendientes con credenciales

- `GET /api/portfolio` devuelve `category` en cada elemento de `valuePropositions`.
- Se muestran 3 servicios, 3 problemas, 3 beneficios y 3 principios desde Supabase.
- El stack se carga desde `tech_stack` y los logos de `public/tech/` se ven correctamente.
- Los enlaces internos funcionan con el header sticky.
- La vista se revisa en escritorio, tableta y 375 px.

### Proyectos — pendientes con credenciales

- `GET /api/portfolio` devuelve los 20 proyectos reales.
- La primera página muestra 10 y la segunda los otros 10.
- Los filtros funcionan con las categorías y tecnologías reales.
- El detalle abre el proyecto correcto y los enlaces de demo o repositorio son válidos.
- `npm --prefix server run db:check` confirma las nueve tablas y los conteos.

### Chat — pendientes de la interfaz

- Verificar desde la UI que el historial se carga al entrar.
- Recargar la página y confirmar que la conversación persiste.
- Borrar el historial desde la UI y comprobar la desaparición de la sesión.
- Conservar la conversación al cambiar de vista y volver al chat.
- Probar timeout, error 429 y fallo de red además de los errores ya cubiertos.

### Contacto — pendientes de la interfaz

- La confirmación aparece solo después de una respuesta `201`.
- `last_name` y `phone` llegan a la base con los valores escritos.
- Un fallo de Supabase devuelve `502` y el formulario conserva los datos.
- La tabla se puede revisar en el panel de Supabase con estado `new`.
- Revisar el formulario en escritorio, tableta y móvil.

### Accesibilidad

- Navegación completa con teclado.
- `aria-current` en la ruta activa.
- Etiquetas y mensajes de error asociados a los campos.
- Contraste suficiente en modo claro y oscuro.
- Respeto a `prefers-reduced-motion`.
