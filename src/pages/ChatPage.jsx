import { useEffect, useRef, useState } from 'react'
import { ChatComposer } from '../components/chat/ChatComposer.jsx'
import { ChatMessageList } from '../components/chat/ChatMessageList.jsx'
import { ChatTypingIndicator } from '../components/chat/ChatTypingIndicator.jsx'
import { Button } from '../components/ui/Button.jsx'
import { SectionHeading } from '../components/ui/SectionHeading.jsx'
import { useChat } from '../hooks/useChat.js'

const SUGGESTED_PROMPTS = [
  '¿Qué proyectos usan React?',
  '¿Cuál es tu experiencia laboral?',
  '¿Qué herramientas de IA utilizas?',
]

export function ChatPage() {
  const {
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
  } = useChat()

  const [confirmClear, setConfirmClear] = useState(false)
  const scrollRef = useRef(null)

  const isHistoryLoading = historyStatus === 'loading'
  const composerDisabled = isSending || isClearing || isHistoryLoading
  const isEmpty = messages.length === 0

  useEffect(() => {
    const container = scrollRef.current

    if (!container) return

    container.scrollTo({
      top: container.scrollHeight,
      behavior: 'smooth',
    })
  }, [messages.length, isSending])

  const handleSend = (message) => {
    setConfirmClear(false)
    return sendMessage(message)
  }

  const handleClear = async () => {
    const cleared = await clearHistory()

    if (cleared) {
      setConfirmClear(false)
    }
  }

  return (
    <section className="page chat-page">
      <SectionHeading
        eyebrow="Asistente con IA"
        title="Conversa con el portafolio"
        description="Pregunta por los proyectos, las tecnologías o la trayectoria. El asistente responde con el contenido guardado en Supabase y la API Key permanece en el backend."
      />

      <div className="chat-layout">
        <div className="chat-window">
          <header className="chat-window__header">
            <div className="chat-identity">
              <span className="chat-identity__mark" aria-hidden="true">
                IA
              </span>
              <div>
                <h2 className="chat-identity__title">
                  Asistente del portafolio
                </h2>
                <p
                  className="chat-identity__status"
                  aria-live="polite"
                >
                  <span
                    className={`chat-status-dot${isSending || isHistoryLoading ? ' chat-status-dot--busy' : ''}`}
                    aria-hidden="true"
                  />
                  {isSending
                    ? 'Escribiendo una respuesta…'
                    : isHistoryLoading
                      ? 'Cargando historial…'
                      : 'Listo para responder'}
                </p>
              </div>
            </div>

            {!isEmpty && (
              <div className="chat-window__tools">
                {confirmClear ? (
                  <div
                    className="chat-clear-confirm"
                    role="group"
                    aria-label="Confirmar borrado del historial"
                  >
                    <span>¿Borrar la conversación?</span>
                    <button
                      type="button"
                      className="chat-clear-confirm__danger"
                      onClick={handleClear}
                      disabled={isClearing || isSending}
                    >
                      {isClearing ? 'Borrando…' : 'Sí, borrar'}
                    </button>
                    <button
                      type="button"
                      className="chat-clear-confirm__cancel"
                      onClick={() => setConfirmClear(false)}
                      disabled={isClearing}
                    >
                      Cancelar
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="chat-clear-button"
                    onClick={() => setConfirmClear(true)}
                    disabled={isSending || isClearing || isHistoryLoading}
                  >
                    Limpiar historial
                  </button>
                )}
              </div>
            )}
          </header>

          {historyError && (
            <div className="chat-alert chat-alert--error" role="alert">
              <div className="chat-alert__body">
                <strong>No se pudo cargar el historial.</strong>
                <p>{historyError}</p>
              </div>
              <Button
                variant="secondary"
                onClick={reloadHistory}
                disabled={isSending || isClearing}
              >
                Reintentar
              </Button>
            </div>
          )}

          <div
            className="chat-window__body"
            ref={scrollRef}
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            aria-busy={isSending}
          >
            {isHistoryLoading && isEmpty ? (
              <div className="chat-loading" role="status">
                <span className="loader" aria-hidden="true" />
                <p>Cargando la conversación guardada…</p>
              </div>
            ) : isEmpty ? (
              <div className="chat-empty">
                <span className="chat-empty__mark" aria-hidden="true">
                  ✦
                </span>
                <h3>¿Por dónde empezamos?</h3>
                <p>
                  Puedo responder sobre los proyectos, el stack, la formación
                  y las decisiones técnicas de este portafolio. Las respuestas
                  usan únicamente la información del perfil.
                </p>
                <ul className="chat-empty__list">
                  <li>Proyectos</li>
                  <li>Experiencia</li>
                  <li>Tecnologías</li>
                  <li>Contacto</li>
                </ul>
              </div>
            ) : (
              <ChatMessageList
                messages={messages}
                onRetry={retryMessage}
                disabled={isSending || isClearing}
              />
            )}

            {isSending && <ChatTypingIndicator />}
          </div>

          {sendError && (
            <div className="chat-alert chat-alert--error" role="alert">
              <div className="chat-alert__body">
                <strong>No se pudo enviar el mensaje.</strong>
                <p>{sendError}</p>
              </div>
              <button
                type="button"
                className="chat-alert__dismiss"
                onClick={dismissSendError}
                aria-label="Descartar aviso de error"
              >
                ×
              </button>
            </div>
          )}

          <ChatComposer
            onSend={handleSend}
            disabled={composerDisabled}
            isSending={isSending}
            suggestions={isEmpty && !isHistoryLoading ? SUGGESTED_PROMPTS : []}
          />

          <p className="chat-note">
            Las respuestas se generan con inteligencia artificial a partir del
            contenido del portafolio. Verifica la información importante.
          </p>
        </div>

        <aside className="chat-aside" aria-label="Cómo funciona el asistente">
          <section className="chat-info-card">
            <span className="eyebrow">Cómo funciona</span>
            <h2>React → Express → Gemini</h2>
            <ol className="chat-steps">
              <li>
                <span className="chat-steps__number" aria-hidden="true">
                  01
                </span>
                <div>
                  <strong>Escribes y envías</strong>
                  <p>
                    El componente guarda el texto con useState y lo muestra
                    al instante en la conversación.
                  </p>
                </div>
              </li>
              <li>
                <span className="chat-steps__number" aria-hidden="true">
                  02
                </span>
                <div>
                  <strong>React llama a Express</strong>
                  <p>
                    El navegador solo conoce /api/chat. La API Key nunca
                    llega al frontend.
                  </p>
                </div>
              </li>
              <li>
                <span className="chat-steps__number" aria-hidden="true">
                  03
                </span>
                <div>
                  <strong>Express consulta a Gemini</strong>
                  <p>
                    El backend añade el contexto del portafolio y los últimos
                    mensajes del historial.
                  </p>
                </div>
              </li>
              <li>
                <span className="chat-steps__number" aria-hidden="true">
                  04
                </span>
                <div>
                  <strong>La respuesta se guarda</strong>
                  <p>
                    Supabase conserva la conversación para recuperarla en la
                    próxima visita.
                  </p>
                </div>
              </li>
            </ol>
          </section>

          <section className="chat-info-card chat-info-card--soft">
            <h2>Privacidad y datos</h2>
            <ul>
              <li>Solo se guarda un identificador anónimo en localStorage.</li>
              <li>El historial vive en las tablas chat_sessions y chat_messages.</li>
              <li>Las credenciales permanecen en server/.env.</li>
            </ul>
          </section>
        </aside>
      </div>
    </section>
  )
}
