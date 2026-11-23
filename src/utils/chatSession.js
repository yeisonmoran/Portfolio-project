
const STORAGE_KEY = 'portfolio.chat.sessionId'


const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

function createSessionId() {
  // crypto.randomUUID existe en navegadores modernos.
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID()
  }

  // Respaldo para navegadores antiguos: genera un UUID con Math.random.

  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (character) => {
    const random = Math.floor(Math.random() * 16)
    const value = character === 'x' ? random : (random & 0x3) | 0x8
    return value.toString(16)
  })
}

export function getOrCreateChatSession() {
  try {
    const storedSessionId = window.localStorage.getItem(STORAGE_KEY)

    // Si ya hay un UUID válido, se reutiliza la misma conversación.
    if (storedSessionId && UUID_PATTERN.test(storedSessionId)) {
      return storedSessionId
    }

    const sessionId = createSessionId()
    window.localStorage.setItem(STORAGE_KEY, sessionId)
    return sessionId
  } catch {
    // Si localStorage está bloqueado, el chat funciona solo en memoria.
    return createSessionId()
  }
}
