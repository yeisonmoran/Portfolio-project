const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:3001/api'
).replace(/\/$/, '')

export async function apiRequest(
  path,
  { method = 'GET', body, headers, timeout = 15000 } = {},
) {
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

    const payload = await response.json().catch(() => null)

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
    if (error.name === 'AbortError') {
      const timeoutError = new Error(
        'La solicitud tardó demasiado. Intenta de nuevo.',
      )
      timeoutError.code = 'REQUEST_TIMEOUT'
      throw timeoutError
    }

    if (error instanceof TypeError) {
      const connectionError = new Error(
        'No se pudo conectar con el servidor. Verifica que el backend esté activo.',
      )
      connectionError.code = 'CONNECTION_ERROR'
      throw connectionError
    }

    throw error
  } finally {
    clearTimeout(timeoutId)
  }
}
