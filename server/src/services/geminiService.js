import { env } from '../config/env.js'
import { createHttpError } from '../utils/httpError.js'

const GEMINI_BASE_URL =
  'https://generativelanguage.googleapis.com/v1beta/models'
const GEMINI_TIMEOUT_MS = 30000

function toGeminiContents(messages = []) {
  return messages.reduce((contents, message) => {
    const role = message.role === 'assistant' ? 'model' : 'user'
    const previous = contents.at(-1)

    if (previous?.role === role) {
      previous.parts[0].text += `\n\n${message.content}`
      return contents
    }

    contents.push({
      role,
      parts: [{ text: message.content }],
    })

    return contents
  }, [])
}

export async function generateChatReply({ systemPrompt, messages }) {
  if (!env.geminiApiKey) {
    throw createHttpError(
      503,
      'AI_NOT_CONFIGURED',
      'El asistente de IA no está configurado. Agrega GEMINI_API_KEY en server/.env.',
    )
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), GEMINI_TIMEOUT_MS)

  try {
    const response = await fetch(
      `${GEMINI_BASE_URL}/${encodeURIComponent(env.geminiModel)}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': env.geminiApiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemPrompt }],
          },
          contents: toGeminiContents(messages),
          generationConfig: {
            temperature: 0.6,
            maxOutputTokens: 900,
          },
        }),
        signal: controller.signal,
      },
    )

    const payload = await response.json().catch(() => null)

    if (response.status === 401 || response.status === 403) {
      throw createHttpError(
        503,
        'AI_AUTH_FAILED',
        'El asistente no está disponible. Revisa la configuración del servicio de IA.',
      )
    }

    if (response.status === 404) {
      const error = createHttpError(
        503,
        'AI_MODEL_UNAVAILABLE',
        'El modelo de IA configurado ya no está disponible. Revisa GEMINI_MODEL en server/.env.',
      )
      error.cause = payload?.error
      throw error
    }

    if (response.status === 429) {
      throw createHttpError(
        429,
        'AI_RATE_LIMITED',
        'El asistente recibió demasiadas solicitudes. Espera un momento e intenta de nuevo.',
      )
    }

    if (response.status === 503) {
      const error = createHttpError(
        503,
        'AI_UPSTREAM_UNAVAILABLE',
        'El servicio de IA está temporalmente saturado. Intenta de nuevo en unos minutos.',
      )
      error.cause = payload?.error
      throw error
    }

    if (!response.ok) {
      const error = createHttpError(
        502,
        'AI_UPSTREAM_ERROR',
        'El servicio de IA no pudo procesar la solicitud. Intenta de nuevo.',
      )
      error.cause = payload?.error
      throw error
    }

    const parts = payload?.candidates?.[0]?.content?.parts ?? []
    const text = parts
      .filter((part) => typeof part.text === 'string')
      .map((part) => part.text)
      .join('\n')
      .trim()

    if (!text) {
      throw createHttpError(
        502,
        'AI_EMPTY_RESPONSE',
        'El asistente no pudo generar una respuesta. Intenta reformular tu pregunta.',
      )
    }

    return text
  } catch (error) {
    if (error.name === 'AbortError') {
      throw createHttpError(
        504,
        'AI_TIMEOUT',
        'El asistente tardó demasiado en responder. Intenta de nuevo.',
      )
    }

    if (error.code) {
      throw error
    }

    throw createHttpError(
      502,
      'AI_UNAVAILABLE',
      'No se pudo conectar con el servicio de IA. Intenta de nuevo.',
    )
  } finally {
    clearTimeout(timeoutId)
  }
}
