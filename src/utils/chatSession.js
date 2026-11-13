const STORAGE_KEY = 'portfolio.chat.sessionId'
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

function createSessionId() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID()
  }

  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (character) => {
    const random = Math.floor(Math.random() * 16)
    const value = character === 'x' ? random : (random & 0x3) | 0x8
    return value.toString(16)
  })
}

export function getOrCreateChatSession() {
  try {
    const storedSessionId = window.localStorage.getItem(STORAGE_KEY)

    if (storedSessionId && UUID_PATTERN.test(storedSessionId)) {
      return storedSessionId
    }

    const sessionId = createSessionId()
    window.localStorage.setItem(STORAGE_KEY, sessionId)
    return sessionId
  } catch {
    return createSessionId()
  }
}
