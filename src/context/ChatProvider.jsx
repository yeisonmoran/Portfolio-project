import { useCallback, useEffect, useRef, useState } from 'react'
import {
  clearChatHistory,
  getChatHistory,
  sendChatMessage,
} from '../services/chatService.js'
import { getOrCreateChatSession } from '../utils/chatSession.js'
import { ChatContext } from './chatContext.js'

export function ChatProvider({ children }) {
  const [sessionId] = useState(getOrCreateChatSession)
  const [messages, setMessages] = useState([])
  const [historyStatus, setHistoryStatus] = useState('loading')
  const [historyError, setHistoryError] = useState('')
  const [sendError, setSendError] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [isClearing, setIsClearing] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)
  const sendingRef = useRef(false)
  const clearingRef = useRef(false)
  const temporaryIdRef = useRef(0)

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
      if (sendingRef.current) return false

      const trimmedContent =
        typeof content === 'string' ? content.trim() : ''

      if (!trimmedContent) return false

      sendingRef.current = true
      setIsSending(true)
      setSendError('')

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
        sendingRef.current = false
        setIsSending(false)
      }
    },
    [sessionId],
  )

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
