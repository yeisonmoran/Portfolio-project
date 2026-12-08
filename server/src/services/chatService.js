import { requireSupabase } from '../db/supabase.js'
import { buildSystemPrompt } from '../prompts/chatPrompt.js'
import { createHttpError } from '../utils/httpError.js'
import { generateChatReply } from './geminiService.js'
import { getPortfolio } from './portfolioService.js'

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const MAX_MESSAGE_LENGTH = 2000
const HISTORY_LIMIT = 16
// Además del límite de mensajes, se limita el total de caracteres enviados
// a Gemini. Así una conversación con mensajes largos no dispara los tokens.
const HISTORY_MAX_CHARS = 6000
// El prompt del portafolio cambia poco. Se reutiliza durante dos minutos
// para no consultar Supabase ni reconstruir el texto en cada mensaje.
const PROMPT_CACHE_TTL_MS = 2 * 60 * 1000
let promptCache = { value: '', expiresAt: 0 }

function assertSessionId(sessionId) {
  if (typeof sessionId !== 'string' || !UUID_PATTERN.test(sessionId)) {
    throw createHttpError(
      400,
      'VALIDATION_ERROR',
      'El identificador de sesión no es válido.',
    )
  }

  return sessionId
}

function normalizeMessage(message) {
  if (typeof message !== 'string') {
    throw createHttpError(
      400,
      'VALIDATION_ERROR',
      'El mensaje debe ser un texto.',
    )
  }

  const trimmedMessage = message.trim()

  if (trimmedMessage.length === 0) {
    throw createHttpError(
      400,
      'VALIDATION_ERROR',
      'El mensaje no puede estar vacío.',
    )
  }

  if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
    throw createHttpError(
      400,
      'VALIDATION_ERROR',
      `El mensaje no puede superar los ${MAX_MESSAGE_LENGTH} caracteres.`,
    )
  }

  return trimmedMessage
}

function unwrap(result, message) {
  if (result.error) {
    const error = createHttpError(502, 'DATABASE_QUERY_FAILED', message)
    error.cause = result.error
    throw error
  }

  return result.data
}

function mapMessage(row) {
  return {
    id: row.id,
    role: row.role,
    content: row.content,
    createdAt: row.created_at,
  }
}

function takeRecentConversation(messages) {
  const recentMessages = messages.slice(-HISTORY_LIMIT)
  const selectedMessages = []
  let characterCount = 0

  // Se recorre desde el final para conservar siempre los mensajes más
  // recientes. El primero se incluye aunque supere el presupuesto.
  for (let index = recentMessages.length - 1; index >= 0; index -= 1) {
    const message = recentMessages[index]
    const contentLength = message.content?.length ?? 0

    if (
      selectedMessages.length > 0 &&
      characterCount + contentLength > HISTORY_MAX_CHARS
    ) {
      break
    }

    selectedMessages.unshift(message)
    characterCount += contentLength
  }

  return selectedMessages[0]?.role === 'assistant'
    ? selectedMessages.slice(1)
    : selectedMessages
}

async function getCachedSystemPrompt() {
  if (promptCache.value && Date.now() < promptCache.expiresAt) {
    return promptCache.value
  }

  const portfolio = await getPortfolio()
  const systemPrompt = buildSystemPrompt(portfolio)

  promptCache = {
    value: systemPrompt,
    expiresAt: Date.now() + PROMPT_CACHE_TTL_MS,
  }

  return systemPrompt
}

async function ensureSession(client, sessionId) {
  const result = await client.from('chat_sessions').upsert(
    { id: sessionId },
    {
      onConflict: 'id',
      ignoreDuplicates: true,
    },
  )

  unwrap(result, 'No se pudo crear la sesión del chat.')
}

async function readMessages(client, sessionId) {
  const result = await client
    .from('chat_messages')
    .select('id, role, content, created_at')
    .eq('session_id', sessionId)
    .order('created_at', { ascending: true })

  const rows = unwrap(result, 'No se pudo leer el historial del chat.')
  return (rows ?? []).map(mapMessage)
}

async function saveMessage(client, sessionId, role, content) {
  const result = await client
    .from('chat_messages')
    .insert({
      session_id: sessionId,
      role,
      content,
    })
    .select('id, role, content, created_at')
    .single()

  return mapMessage(unwrap(result, 'No se pudo guardar el mensaje.'))
}

export async function getChatHistory(sessionId) {
  const validSessionId = assertSessionId(sessionId)
  const client = requireSupabase()
  const messages = await readMessages(client, validSessionId)

  return {
    sessionId: validSessionId,
    messages,
  }
}

export async function sendChatMessage({ sessionId, message }) {
  const validSessionId = assertSessionId(sessionId)
  const validMessage = normalizeMessage(message)
  const client = requireSupabase()

  await ensureSession(client, validSessionId)

  const previousMessages = await readMessages(client, validSessionId)
  const lastMessage = previousMessages.at(-1)
  const isPendingRetry =
    lastMessage?.role === 'user' && lastMessage.content === validMessage

  const userMessage = isPendingRetry
    ? lastMessage
    : await saveMessage(client, validSessionId, 'user', validMessage)

  const history = isPendingRetry
    ? previousMessages
    : [...previousMessages, userMessage]

  const systemPrompt = await getCachedSystemPrompt()

  const assistantContent = await generateChatReply({
    systemPrompt,
    messages: takeRecentConversation(history),
  })

  const assistantMessage = await saveMessage(
    client,
    validSessionId,
    'assistant',
    assistantContent,
  )

  return {
    sessionId: validSessionId,
    userMessage,
    assistantMessage,
  }
}

export async function clearChatHistory(sessionId) {
  const validSessionId = assertSessionId(sessionId)
  const client = requireSupabase()

  const result = await client
    .from('chat_sessions')
    .delete()
    .eq('id', validSessionId)

  unwrap(result, 'No se pudo borrar el historial del chat.')

  return { sessionId: validSessionId }
}
