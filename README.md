# Portafolio profesional con asistente de IA

Aplicación full stack para presentar un portafolio de desarrollo web, explorar proyectos y conversar con un asistente que responde usando el contenido del portafolio.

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

## Requisitos

- Node.js 20.19 o superior
- npm
- Proyecto de Supabase
- API key de Gemini

## Instalación

```bash
# Dependencias del frontend
npm install

# Dependencias del backend
npm --prefix server install
```

Copiar las variables de entorno:

```bash
# Frontend
cp .env.example .env.local

# Backend
cp server/.env.example server/.env
```

En Windows, se pueden crear los archivos manualmente con el contenido de los `.env.example`.

### Configurar Supabase

1. Crear un proyecto en Supabase.
2. En el SQL Editor, ejecutar `server/db/schema.sql`.
3. Ejecutar `server/db/seed.sql` para cargar los datos de muestra.
4. Completar en `server/.env`:

```text
SUPABASE_URL=https://tu-proyecto.supabase.co
SUPABASE_SECRET_KEY=tu-secret-key
```

Supabase llama **secret key** a la clave privada nueva (`sb_secret_...`). Si el proyecto aún usa el formato anterior, también se acepta `SUPABASE_SERVICE_ROLE_KEY`.

5. Verificar tablas, columnas y conteos:

```bash
npm --prefix server run db:check
```

La secret key es privada. No debe llevar el prefijo `VITE_` ni subirse al repositorio.

### Configurar Gemini

Completar en `server/.env`:

```text
GEMINI_API_KEY=tu-api-key
GEMINI_MODEL=gemini-3.6-flash
```

## Ejecutar el proyecto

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

El backend se detiene si cierras su terminal; Vite puede seguir respondiendo. Si la interfaz muestra “No se pudo conectar con el servidor”, vuelve a ejecutar `npm run dev:server`. Los reinicios por cambios en `server/src` los hace `node --watch-path=src` y son normales.

## Comandos

| Comando | Función |
|---|---|
| `npm run dev` | Servidor de desarrollo de Vite. |
| `npm run dev:server` | API Express con recarga automática. |
| `npm run lint` | Oxlint sobre el repositorio. |
| `npm run build` | Build de producción del frontend. |
| `npm run preview` | Sirve el build de producción. |
| `npm --prefix server run db:check` | Verifica tablas, columnas y conteos en Supabase. |

No hay framework de tests automatizados. La verificación se documenta en `docs/06-pruebas.md`.

## API

| Método | Ruta | Estado |
|---|---|---|
| `GET` | `/api/health` | Implementado |
| `GET` | `/api/portfolio` | Implementado |
| `POST` | `/api/contact` | Implementado |
| `GET` | `/api/chat/:sessionId` | Implementado |
| `POST` | `/api/chat` | Implementado |
| `DELETE` | `/api/chat/:sessionId` | Implementado |

### Inicio

La vista `/` presenta los perfiles, un resumen de métricas del portafolio, tres proyectos destacados (o los primeros del catálogo), una muestra del stack, los servicios principales y un CTA. Los proyectos destacados usan `ProjectCard` y enlazan al detalle mediante `?proyecto=<slug>`.

### Proyectos

La vista `/proyectos` muestra el catálogo en tarjetas reutilizables, con dos filtros combinados (categoría y tecnología), diez proyectos por página y paginación. Al abrir un proyecto se muestra un panel lateral accesible con resumen, descripción, aportes, tecnologías y enlaces de demo o repositorio. El panel se cierra con `Escape`, con el botón de cierre o haciendo clic fuera; el proyecto seleccionado se refleja en la URL para poder compartir el enlace.

### Chat con IA

La vista de chat permite enviar preguntas, muestra las respuestas del asistente, indica cuándo está escribiendo y conserva el historial en Supabase. El navegador solo guarda un UUID anónimo en `localStorage`; el backend valida los mensajes, construye el contexto con el contenido del portafolio y es el único que consulta a Gemini.

Para probarlo hacen falta Supabase y `GEMINI_API_KEY`. Sin esas credenciales, la interfaz muestra errores controlados en lugar de fallar. El contrato completo está en `docs/04-api.md` y el flujo en `docs/05-ia.md`.

### Propuesta de valor

La vista `/propuesta-de-valor` presenta servicios, problemas que resuelve, tecnologías, beneficios, un CTA y el formulario de contacto. Los bloques se alimentan de `value_propositions` mediante `category` (`service`, `problem`, `benefit` y `principle`), mientras las tecnologías vienen de `tech_stack`. `ValueSection` y `ValueCard` reutilizan la misma presentación para las tres listas de tarjetas.

### Formulario de contacto

La vista de propuesta de valor incluye un formulario con nombre, apellidos, correo, teléfono y descripción del proyecto. React valida los campos con `useContactForm`, muestra los errores junto a cada input y enfoca el primero inválido; Express repite las mismas reglas antes de guardar en `contact_messages`. La confirmación aparece solo después de un `201`.

El esquema actualizado agrega `last_name` y `phone` a `contact_messages`. En bases creadas antes de la fase 5, `schema.sql` incluye una migración de compatibilidad.

## Datos de muestra

El seed incluye los dos perfiles reales de Yeison Lara y Bayron Daniel Saldana, 20 proyectos de ejemplo, 4 experiencias, 4 estudios, 20 tecnologías y 13 tarjetas de propuesta de valor. Los proyectos siguen identificados como ejemplos y deben reemplazarse por proyectos reales antes de presentar el portafolio.

En la base actual, los dos perfiles tienen avatar en Supabase Storage y el seed incluye esas URLs. Si un perfil no tuviera foto, la interfaz muestra sus iniciales. En un proyecto de Supabase nuevo hay que subir las imágenes o dejar `avatar_url` en `null`.

`experiences` y `education` no tienen `profile_id`: el timeline es compartido entre los dos integrantes y por eso aparecen dos filas de UNIAJC (7.° y 6.°). Asociarlas a cada perfil es una mejora pendiente.

## Documentación

- [Guía del código para principiantes](docs/08-guia-del-codigo.md)
- [Arquitectura](docs/02-arquitectura.md)
- [Base de datos](docs/03-base-de-datos.md)
- [API](docs/04-api.md)
- [Integración con IA](docs/05-ia.md)
- [Pruebas](docs/06-pruebas.md)
- [Guion de sustentación](docs/07-guion-sustentacion.md)
