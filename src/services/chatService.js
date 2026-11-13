import { apiRequest } from './apiClient.js'

const CHAT_TIMEOUT_MS = 45000

export function getChatHistory(sessionId) {
  return apiRequest(`/chat/${encodeURIComponent(sessionId)}`)
}

export function sendChatMessage({ sessionId, message }) {
  return apiRequest('/chat', {
    method: 'POST',
    body: { sessionId, message },
    timeout: CHAT_TIMEOUT_MS,
  })
}

export function clearChatHistory(sessionId) {
  return apiRequest(`/chat/${encodeURIComponent(sessionId)}`, {
    method: 'DELETE',
  })
}
