// Dirección base de la API. En desarrollo apunta al backend local; en
// producción se reemplaza con VITE_API_URL. El replace quita una barra final
// para que las rutas no queden con doble "/".
const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:3001/api'
).replace(/\/$/, '')

// Envoltorio de fetch para todas las llamadas al backend.
// Centraliza la URL, el timeout y la traducción de errores.
export async function apiRequest(
  path,
  { method = 'GET', body, headers, timeout = 15000 } = {},
) {
  // AbortController permite cancelar la petición si tarda demasiado.
  const controller = new AbortController()
  const timeoutId = setTimeout(() => {
    controller.abort()
  }, timeout)

  try {
    const response = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        Accept: 'application/json',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    })

    // Algunas respuestas (por ejemplo 204) no traen JSON: se devuelve null.
    const payload = await response.json().catch(() => null)

    // response.ok es true solo para códigos 200-299.
    if (!response.ok) {
      const error = new Error(
        payload?.error?.message || 'No se pudo completar la solicitud.',
      )
      error.status = response.status
      error.code = payload?.error?.code
      throw error
    }

    return payload
  } catch (error) {
    // AbortError: el setTimeout canceló la petición por timeout.
    if (error.name === 'AbortError') {
      const timeoutError = new Error(
        'La solicitud tardó demasiado. Intenta de nuevo.',
      )
      timeoutError.code = 'REQUEST_TIMEOUT'
      throw timeoutError
    }

    // TypeError: fetch no encontró el servidor (backend apagado o URL mal).
    if (error instanceof TypeError) {
      const connectionError = new Error(
        'No se pudo conectar con el servidor. Verifica que el backend esté activo con "npm run dev:server".',
      )
      connectionError.code = 'CONNECTION_ERROR'
      throw connectionError
    }

    throw error
  } finally {
    // finally se ejecuta siempre: evita que el temporizador quede vivo.
    clearTimeout(timeoutId)
  }
}
