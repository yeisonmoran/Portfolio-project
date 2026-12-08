# API del backend

## Base

```text
http://localhost:3001/api
```

El frontend usa `VITE_API_URL` y centraliza las llamadas en `src/services/apiClient.js`.

## Endpoints de contenido

### GET /api/health

Comprueba que el servidor está activo. No necesita Supabase configurado.

```json
{
  "status": "ok",
  "database": "configured",
  "gemini": "configured",
  "timestamp": "2026-11-10T12:00:00.000Z"
}
```

Si faltan variables, `database` o `gemini` devuelven `missing`.

### GET /api/portfolio

Devuelve todo el contenido del portafolio en una sola respuesta.

```json
{
  "profile": {
    "id": 1,
    "fullName": "Yeison Lara",
    "headline": "Técnico en Soporte TI | Mesa de Ayuda | Infraestructura Tecnológica",
    "bio": "Tecnólogo en Sistemas de Información (último semestre) con experiencia en soporte técnico presencial y remoto...",
    "location": "Cali, Colombia",
    "email": "yeison.lara.ti@gmail.com",
    "phone": "+57 321 503 3494",
    "githubUrl": "https://github.com/yeisonmoran",
    "linkedinUrl": "https://www.linkedin.com/in/yemoran12/",
    "cvUrl": null,
    "avatarUrl": null
  },
  "profiles": [
    {
      "id": 1,
      "fullName": "Yeison Lara",
      "headline": "Técnico en Soporte TI | Mesa de Ayuda | Infraestructura Tecnológica",
      "avatarUrl": null
    },
    {
      "id": 2,
      "fullName": "Bayron Daniel Saldana",
      "headline": "Desarrollador Web | Estudiante de Tecnología en Sistemas",
      "avatarUrl": null
    }
  ],
  "projects": [],
  "experiences": [],
  "education": [],
  "techStack": [],
  "valuePropositions": []
}
```

`profile` conserva el primer perfil para compatibilidad; `profiles` incluye a todos los integrantes ordenados por `id`. Cada perfil incluye `location`, `phone`, `cvUrl` y `avatarUrl` además de los enlaces profesionales. Cada elemento de `experiences` incluye `type` (`work`, `personal` o `education`) y `profileId` (el integrante al que pertenece); cada elemento de `education` incluye `profileId`. Si la base todavía no tiene la migración de atribución, `profileId` llega como `null` y la interfaz omite el badge. Cada elemento de `techStack` incluye `icon` con la ruta del SVG, por ejemplo `/tech/react.svg`. Cada elemento de `valuePropositions` incluye `category` (`service`, `problem`, `benefit` o `principle`) para agrupar los servicios, problemas, beneficios y principios de la vista.

Ejemplo de una experiencia y un estudio atribuidos:

```json
{
  "experiences": [
    {
      "id": 1,
      "profileId": 1,
      "type": "work",
      "period": "Mayo 2024 – Mayo 2025",
      "role": "Practicante de Sistemas",
      "organization": "Agrícola Himalaya S.A.",
      "description": "Soporte técnico presencial y remoto...",
      "achievements": ["Atención y cierre de +50 tickets mensuales en GLPI."]
    }
  ],
  "education": [
    {
      "id": 3,
      "profileId": 1,
      "institution": "Universidad Antonio José Camacho (UNIAJC)",
      "degree": "Tecnólogo en Sistemas de Información",
      "period": "Actualidad",
      "status": "in_progress",
      "description": "Último semestre (7°). Cali, Colombia."
    }
  ]
}
```

Si Supabase no está configurado, responde `503` con el código `DATABASE_NOT_CONFIGURED`.

## Chat

El chat persiste el historial en Supabase y usa a Gemini como modelo. El frontend no envía el contexto del portafolio ni conoce la API key.

### GET /api/chat/:sessionId

Devuelve los mensajes guardados de una sesión anónima.

```json
{
  "sessionId": "8b1e0c7a-3f1d-4b6e-9a2c-5d7f8e9a0b1c",
  "messages": [
    {
      "id": 1,
      "role": "user",
      "content": "¿Qué proyectos usan React?",
      "createdAt": "2026-11-10T12:00:00.000Z"
    },
    {
      "id": 2,
      "role": "assistant",
      "content": "El portafolio incluye...",
      "createdAt": "2026-11-10T12:00:03.000Z"
    }
  ]
}
```

Una sesión nueva devuelve `messages: []`. Si la sesión no existe, también devuelve una lista vacía; el registro de la sesión se crea al enviar el primer mensaje.

### POST /api/chat

```json
{
  "sessionId": "8b1e0c7a-3f1d-4b6e-9a2c-5d7f8e9a0b1c",
  "message": "¿Qué proyectos usan React?"
}
```

Respuesta `201`:

```json
{
  "sessionId": "8b1e0c7a-3f1d-4b6e-9a2c-5d7f8e9a0b1c",
  "userMessage": {
    "id": 1,
    "role": "user",
    "content": "¿Qué proyectos usan React?",
    "createdAt": "2026-11-10T12:00:00.000Z"
  },
  "assistantMessage": {
    "id": 2,
    "role": "assistant",
    "content": "El portafolio incluye...",
    "createdAt": "2026-11-10T12:00:03.000Z"
  }
}
```

El backend valida los datos, crea la sesión si no existe, guarda el mensaje del usuario antes de llamar a Gemini, carga los últimos 16 mensajes con un máximo de 6000 caracteres, construye (o reutiliza durante 120 segundos) el prompt con el contenido de Supabase y guarda la respuesta del asistente. El prompt incluye el `profileId` de cada experiencia y estudio para que el asistente atribuya cada etapa al integrante correcto, y limita cada campo para controlar los tokens.

Si el último mensaje guardado es del usuario y coincide exactamente con el nuevo, el backend reutiliza ese registro en lugar de insertar un duplicado. Así el botón Reintentar no crea dos mensajes del usuario cuando Gemini falló después de guardar el primero.

### DELETE /api/chat/:sessionId

Borra la sesión y, por la relación en cascada, todos sus mensajes. Responde `204` sin cuerpo.

### Validación y tiempos

- `sessionId` debe ser un UUID válido; si no, `400 VALIDATION_ERROR`.
- `message` debe tener entre 1 y 2000 caracteres después de quitar espacios; si no, `400 VALIDATION_ERROR`.
- Gemini tiene un timeout de 30 segundos en el backend.
- El frontend usa un timeout de 45 segundos para el `POST /api/chat`.
- Si Supabase no está configurado, responde `503 DATABASE_NOT_CONFIGURED`.
- Si Gemini no está configurado, responde `503 AI_NOT_CONFIGURED`.
- Los errores de cuota, autenticación, timeout o respuesta vacía se traducen en códigos controlados y mensajes públicos.

## Contacto

### POST /api/contact

Guarda un mensaje del formulario en `contact_messages`.

```json
{
  "name": "María",
  "lastName": "Pérez Gómez",
  "email": "maria.perez@example.com",
  "phone": "3001234567",
  "description": "Quiero construir una aplicación web para gestionar pedidos."
}
```

Respuesta `201`:

```json
{
  "id": 1,
  "message": "Mensaje recibido correctamente."
}
```

Reglas validadas en React y repetidas en Express:

| Campo | Regla |
|---|---|
| `name` | Obligatorio, solo letras y espacios simples, máximo 20 caracteres. |
| `lastName` | Obligatorio, solo letras y espacios simples, máximo 20 caracteres. |
| `email` | Obligatorio, formato válido y máximo 160 caracteres. |
| `phone` | Obligatorio, solo dígitos, entre 7 y 15. |
| `description` | Obligatorio, entre 10 y 2000 caracteres. |

- Un campo inválido devuelve `400 VALIDATION_ERROR` con un mensaje específico.
- Express recorta los espacios antes de validar y guardar.
- La descripción se almacena en la columna `message`; `lastName` se guarda en `last_name`.
- Si falla la inserción en Supabase, responde `502 DATABASE_QUERY_FAILED`.
- Si Supabase no está configurado, responde `503 DATABASE_NOT_CONFIGURED`.

## Estado de los endpoints

| Método | Ruta | Estado |
|---|---|---|
| `GET` | `/api/health` | Implementado |
| `GET` | `/api/portfolio` | Implementado |
| `GET` | `/api/chat/:sessionId` | Implementado |
| `POST` | `/api/chat` | Implementado |
| `DELETE` | `/api/chat/:sessionId` | Implementado |
| `POST` | `/api/contact` | Implementado |

## Formato de error

```json
{
  "error": {
    "code": "DATABASE_NOT_CONFIGURED",
    "message": "La base de datos no está configurada."
  }
}
```

Códigos implementados: `NOT_FOUND`, `DATABASE_NOT_CONFIGURED`, `DATABASE_QUERY_FAILED`, `VALIDATION_ERROR`, `AI_NOT_CONFIGURED`, `AI_AUTH_FAILED`, `AI_MODEL_UNAVAILABLE`, `AI_RATE_LIMITED`, `AI_UPSTREAM_UNAVAILABLE`, `AI_UPSTREAM_ERROR`, `AI_EMPTY_RESPONSE`, `AI_TIMEOUT`, `AI_UNAVAILABLE`, `INTERNAL_ERROR`.

## Variables

```text
Frontend (raíz):   VITE_API_URL=http://localhost:3001/api
Backend (server/): PORT=3001
                   CLIENT_ORIGIN=http://localhost:5173,http://127.0.0.1:5173
                   SUPABASE_URL=...
                   SUPABASE_SECRET_KEY=...
                   # Alternativa heredada: SUPABASE_SERVICE_ROLE_KEY=...
                   GEMINI_API_KEY=...
                   GEMINI_MODEL=...
```

## CORS

El backend permite los orígenes exactos definidos en `CLIENT_ORIGIN`, separados por comas. Fuera de producción también acepta cualquier puerto de `http://localhost` y `http://127.0.0.1`, porque Vite puede pasar de 5173 a 5174 o 5175 cuando el puerto habitual está ocupado. En producción debe configurarse el dominio real.
