import { useCallback, useEffect, useRef, useState } from 'react'
import {
  clearChatHistory,
  getChatHistory,
  sendChatMessage,
} from '../services/chatService.js'
import { getOrCreateChatSession } from '../utils/chatSession.js'
import { ChatContext } from './chatContext.js'

// Guarda el estado del chat para que la conversación no se pierda al
// cambiar de página. El historial real vive en Supabase; aquí solo se
// mantiene en memoria y se sincroniza con la API.
export function ChatProvider({ children }) {
  // useState con función: getOrCreateChatSession se ejecuta una sola vez.
  const [sessionId] = useState(getOrCreateChatSession)
  const [messages, setMessages] = useState([])
  const [historyStatus, setHistoryStatus] = useState('loading')
  const [historyError, setHistoryError] = useState('')
  const [sendError, setSendError] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [isClearing, setIsClearing] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  // Los useRef evitan dos envíos o dos borrados al mismo tiempo.
  // No se usan para mostrar cambios: para eso están los useState.
  const sendingRef = useRef(false)
  const clearingRef = useRef(false)
  // Contador para crear ids temporales únicos ("temporary-1", "temporary-2").
  const temporaryIdRef = useRef(0)

  // Carga el historial guardado cada vez que cambia la sesión o se reintenta.
  useEffect(() => {
    let isActive = true

    getChatHistory(sessionId)
      .then((data) => {
        if (!isActive) return
        setMessages(Array.isArray(data?.messages) ? data.messages : [])
        setHistoryStatus('ready')
      })
      .catch((error) => {
        if (!isActive) return
        setHistoryError(error.message)
        setHistoryStatus('error')
      })

    return () => {
      isActive = false
    }
  }, [sessionId, reloadKey])

  const reloadHistory = useCallback(() => {
    if (sendingRef.current || clearingRef.current) return
    setHistoryStatus('loading')
    setHistoryError('')
    setReloadKey((currentKey) => currentKey + 1)
  }, [])

  const sendMessage = useCallback(
    async (content) => {
      // Evita enviar dos mensajes a la vez.
      if (sendingRef.current) return false

      const trimmedContent =
        typeof content === 'string' ? content.trim() : ''

      // No se envían mensajes vacíos.
      if (!trimmedContent) return false

      sendingRef.current = true
      setIsSending(true)
      setSendError('')

      // Mensaje "optimista": se muestra antes de que responda el backend
      // para que la interfaz se sienta inmediata. Luego se reemplaza por el
      // mensaje real que devuelve la API.
      temporaryIdRef.current += 1
      const temporaryId = `temporary-${temporaryIdRef.current}`
      const optimisticMessage = {
        id: temporaryId,
        role: 'user',
        content: trimmedContent,
        createdAt: new Date().toISOString(),
        status: 'sending',
      }

      setMessages((currentMessages) => [
        ...currentMessages,
        optimisticMessage,
      ])

      try {
        const result = await sendChatMessage({
          sessionId,
          message: trimmedContent,
        })

        // Reemplaza el mensaje temporal por el guardado en Supabase y
        // agrega la respuesta del asistente.
        setMessages((currentMessages) => {
          const confirmedMessages = currentMessages.map((message) =>
            message.id === temporaryId
              ? { ...result.userMessage, status: 'sent' }
              : message,
          )

          return [...confirmedMessages, result.assistantMessage]
        })
        setHistoryStatus('ready')
        setHistoryError('')

        return true
      } catch (error) {
        // Si falla, el mensaje queda marcado como "failed" y la interfaz
        // ofrece reintentarlo sin perder lo escrito.
        setMessages((currentMessages) =>
          currentMessages.map((message) =>
            message.id === temporaryId
              ? { ...message, status: 'failed' }
              : message,
          ),
        )
        setSendError(error.message)
        return false
      } finally {
        // finally se ejecuta tanto si funcionó como si falló.
        sendingRef.current = false
        setIsSending(false)
      }
    },
    [sessionId],
  )

  // Quita el mensaje fallido y lo vuelve a enviar.
  const retryMessage = useCallback(
    (message) => {
      if (sendingRef.current) return
      setMessages((currentMessages) =>
        currentMessages.filter((item) => item.id !== message.id),
      )
      sendMessage(message.content)
    },
    [sendMessage],
  )

  // Borra la conversación en Supabase y limpia la pantalla.
  const clearHistory = useCallback(async () => {
    if (clearingRef.current || sendingRef.current) return false

    clearingRef.current = true
    setIsClearing(true)
    setSendError('')
    setHistoryError('')

    try {
      await clearChatHistory(sessionId)
      setMessages([])
      setHistoryStatus('ready')
      return true
    } catch (error) {
      setSendError(error.message)
      return false
    } finally {
      clearingRef.current = false
      setIsClearing(false)
    }
  }, [sessionId])

  const dismissSendError = useCallback(() => {
    setSendError('')
  }, [])

  return (
    <ChatContext.Provider
      value={{
        sessionId,
        messages,
        historyStatus,
        historyError,
        sendError,
        isSending,
        isClearing,
        sendMessage,
        retryMessage,
        reloadHistory,
        clearHistory,
        dismissSendError,
      }}
    >
      {children}
    </ChatContext.Provider>
  )
}
