import { apiRequest } from './apiClient.js'

export function sendContactMessage(payload) {
  return apiRequest('/contact', {
    method: 'POST',
    body: payload,
  })
}
