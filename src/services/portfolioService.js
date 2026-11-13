import { apiRequest } from './apiClient.js'

export function getPortfolio() {
  return apiRequest('/portfolio')
}
