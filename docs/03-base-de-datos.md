# Base de datos

## Proveedor

Se usa Supabase por su capa gratuita de PostgreSQL, su editor SQL y su panel de administración. La base se consulta únicamente desde el backend.

## Configuración

1. Crear un proyecto en Supabase.
2. Abrir el SQL Editor y ejecutar `server/db/schema.sql`.
3. Ejecutar `server/db/seed.sql` para cargar los datos de muestra.
4. Copiar `server/.env.example` a `server/.env`.
5. Completar `SUPABASE_URL` y `SUPABASE_SECRET_KEY` con los valores del proyecto.
6. No usar la secret key (antes `service_role`) en el frontend ni subirla al repositorio.

## Diagrama entidad-relación

```mermaid
erDiagram
  CHAT_SESSIONS ||--o{ CHAT_MESSAGES : contiene
  PROFILES ||--o{ EXPERIENCES : atribuye
  PROFILES ||--o{ EDUCATION : atribuye
  PROFILES {
    smallint id PK
    text full_name
    text headline
    text bio
    text location
    text email
    text phone
    text avatar_url
  }
  PROJECTS {
    bigint id PK
    text title
    text slug
    text category
    text_array technologies
    int year
  }
  EXPERIENCES {
    bigint id PK
    smallint profile_id FK
    text period
    text role
    text organization
  }
  EDUCATION {
    bigint id PK
    smallint profile_id FK
    text institution
    text degree
    text period
  }
  TECH_STACK {
    bigint id PK
    text name
    text category
  }
  VALUE_PROPOSITIONS {
    bigint id PK
    text category
    text title
    text description
  }
  CONTACT_MESSAGES {
    bigint id PK
    text name
    text last_name
    text email
    text phone
    text message
    text status
    timestamptz created_at
  }
  CHAT_MESSAGES {
    bigint id PK
    uuid session_id FK
    text role
    text content
  }
```

## Tablas

| Tabla | Propósito |
|---|---|
| `profiles` | Los perfiles de los integrantes del portafolio (Yeison y Bayron). |
| `projects` | Los 20 proyectos del portafolio. |
| `experiences` | Las 5 experiencias almacenadas; la vista Stack solo renderiza las 3 laborales. |
| `education` | Los 4 estudios almacenados; se renderizan en “Estudios y certificaciones” dentro de Stack. |
| `tech_stack` | Tecnologías agrupadas por categoría, con icono SVG. |
| `value_propositions` | Servicios, problemas, beneficios y principios de la propuesta de valor, agrupados por categoría. |
| `contact_messages` | Mensajes del formulario con nombre, apellidos, correo, teléfono y descripción del proyecto. |
| `chat_sessions` | Sesiones anónimas del chat. |
| `chat_messages` | Historial de mensajes de cada sesión. |

## Decisiones de modelado

- `projects.technologies` y `experiences.achievements` son arreglos de PostgreSQL. Para 20 proyectos es más simple que una tabla de unión; si el catálogo crece, se puede normalizar.
- `projects.category` solo admite `frontend`, `backend` o `fullstack`.
- `experiences.type` solo admite `work`, `personal` o `education`. La vista Stack filtra `work` para el timeline laboral; los proyectos personales no aparecen. Los estudios viven en la tabla `education` y se muestran en un timeline independiente.
- `experiences.profile_id` y `education.profile_id` son claves foráneas obligatorias a `profiles.id`. La API las expone como `profileId`; la vista de Stack muestra el nombre del integrante en cada experiencia laboral y en cada estudio, y el chat recibe las tres etapas laborales y los cuatro estudios. En bases existentes, la migración agrega la columna nullable, rellena las 8 filas históricas conocidas por su organización o descripción y luego aplica `not null`; el seed actual agrega la novena fila (Servicios freelance) ya con su dueño.
- `tech_stack.icon` guarda la ruta de un SVG local, por ejemplo `/tech/react.svg`.
- `value_propositions.category` solo admite `service`, `problem`, `benefit` o `principle`. Permite reutilizar una sola tabla para las secciones de la propuesta de valor sin duplicar contenido.
- Las filas creadas antes de la fase 6 reciben `principle` durante la migración; el seed actualizado reemplaza los datos de muestra por 13 elementos clasificados.
- `chat_messages.role` solo admite `user` o `assistant`.
- `contact_messages.status` permite `new`, `read` y `archived`.
- `contact_messages.last_name` y `contact_messages.phone` son obligatorios en el esquema nuevo. En bases creadas antes de la fase 5 se agregan como columnas nullable para no romper las filas existentes; Express sigue exigiendo ambos valores antes de insertar.
- `contact_messages.name` y `last_name` limitan a 20 caracteres; `phone` exige entre 7 y 15 dígitos y `message` entre 10 y 2000.
- La API recibe `description` y la guarda en `contact_messages.message`; el resto de campos mantiene su nombre en camelCase (`lastName`) o se mapea a snake_case (`last_name`).
- `chat_messages.session_id` elimina en cascada al borrar la sesión.
- Un trigger actualiza `chat_sessions.updated_at` cuando entra un mensaje nuevo.

## Formulario de contacto

| Columna | Regla |
|---|---|
| `name` | Obligatorio, solo letras y espacios simples, máximo 20 caracteres. |
| `last_name` | Obligatorio, solo letras y espacios simples, máximo 20 caracteres. |
| `email` | Obligatorio, formato válido y máximo 160 caracteres. |
| `phone` | Obligatorio, solo dígitos, entre 7 y 15. |
| `message` | Descripción del proyecto, obligatoria, entre 10 y 2000 caracteres. |

`status` empieza en `new` y `created_at` registra la fecha de recepción. La tabla no se consulta desde el frontend: los mensajes se revisan desde Supabase o con herramientas administrativas.

## Seguridad

- RLS está activado en todas las tablas.
- No hay políticas públicas porque el cliente no consulta Supabase directamente.
- El backend usa la secret key (`sb_secret_...`) o la `service_role` heredada; ambas omiten RLS y nunca salen del servidor.
- Validar los datos en el backend además de en el frontend.
- No registrar claves ni contenido sensible en los logs.

## Datos de muestra

`seed.sql` carga:

- 20 proyectos, identificados como “Proyecto de ejemplo”.
- 5 experiencias almacenadas: Servicios freelance, Agrícola Himalaya y By Marnin Mokeup como proyecto personal (Yeison); Suprapack y el proyecto personal de la API (Bayron). La vista Stack muestra solo Servicios freelance, Agrícola Himalaya y Suprapack.
- 4 estudios almacenados: IE Normal Superior la Inmaculada y UNIAJC 7.° (Yeison); Instituto Ser Internacional Diamante y UNIAJC 6.° (Bayron). Se renderizan en “Estudios y certificaciones” y se envían al contexto del chat.
- 21 tecnologías, cada una con su icono en `public/tech/`. Las de IA son ChatGPT, Gemini API y OpenCode.
- 13 tarjetas de propuesta de valor: 4 servicios, 3 problemas, 3 beneficios y 3 principios.
- Los perfiles reales de Yeison Lara y Bayron Daniel Saldana, con titular, biografía, ubicación, correo, teléfono y enlaces.

El seed incluye las URLs de las dos fotos alojadas en Supabase Storage. Si un perfil no tiene `avatar_url` o la imagen no carga, la interfaz muestra sus iniciales. En un proyecto de Supabase nuevo hay que subir las imágenes al bucket o dejar `avatar_url` en `null`.

Los proyectos siguen siendo datos de muestra hasta que se reemplacen por proyectos reales.

La atribución por perfil se dedujo del historial de Git y coincide con la biografía de cada integrante; no se alteró el contenido de las filas. Las dos filas de UNIAJC siguen almacenadas aunque ya no se muestren. En una base existente, ejecutar `schema.sql` aplica la migración sin tocar los textos. La coincidencia del segundo bachillerato usa “Ser Internacional Diamante” para aceptar tanto la forma del seed como la variante “Institutto” que existe en la base actual.

## Verificación del esquema

Después de configurar `server/.env` y ejecutar el SQL:

```bash
npm --prefix server run db:check
```

El script `server/scripts/check-db.mjs` consulta las nueve tablas, comprueba las columnas agregadas por las migraciones (`profiles.phone`, `profiles.avatar_url`, `experiences.type`, `experiences.profile_id`, `education.profile_id`, `tech_stack.icon`, `value_propositions.category`, `contact_messages.last_name` y `contact_messages.phone`), verifica que ninguna experiencia ni estudio quede sin `profile_id` y confirma que existan proyectos. Si falta una tabla, una columna, la atribución o el seed, muestra el error y recuerda ejecutar `schema.sql` y `seed.sql`.

## Capa gratuita

La capa gratuita de Supabase puede pausar el proyecto tras un periodo de inactividad. Antes de una demostración, abrir el panel de Supabase o hacer una petición a `/api/portfolio` para despertarlo. Revisar los límites vigentes en la cuenta antes de la entrega.
