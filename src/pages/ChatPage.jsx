import { useEffect, useRef, useState } from 'react'
import { ChatComposer } from '../components/chat/ChatComposer.jsx'
import { ChatMessageList } from '../components/chat/ChatMessageList.jsx'
import { ChatTypingIndicator } from '../components/chat/ChatTypingIndicator.jsx'
import { ContactForm } from '../components/contact/ContactForm.jsx'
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
        eyebrow="Asistente y contacto"
        title="Chat de conversación"
        description="Conversa con el asistente sobre los proyectos, las tecnologías y la experiencia del equipo, o cuéntanos tu proyecto en el formulario de contacto."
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
                  Puedo responder sobre los proyectos, el stack, la experiencia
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

        <div id="contacto" className="chat-contact">
          <section
            className="contact-layout"
            aria-labelledby="chat-contact-title"
          >
            <div className="contact-intro">
              <span className="eyebrow">Contacto</span>
              <h2 id="chat-contact-title">Hablemos de tu proyecto</h2>
              <p className="contact-intro__lead">
                Cuéntanos qué necesitas y qué problema quieres resolver. Con esa
                información podemos proponerte un alcance inicial. También puedes
                usar la conversación de arriba para conocer mejor el portafolio.
              </p>
            </div>

            <ContactForm />
          </section>
        </div>
      </div>
    </section>
  )
}
