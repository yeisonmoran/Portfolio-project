const timeFormatter = new Intl.DateTimeFormat('es', {
  hour: '2-digit',
  minute: '2-digit',
})

function formatTime(value) {
  if (!value) return ''

  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '' : timeFormatter.format(date)
}

export function ChatMessage({ message, onRetry, disabled = false }) {
  const isUser = message.role === 'user'
  const isFailed = message.status === 'failed'
  const isPending = message.status === 'sending'
  const time = formatTime(message.createdAt)

  return (
    <article
      className={`chat-message chat-message--${isUser ? 'user' : 'assistant'}${isFailed ? ' chat-message--failed' : ''}`}
    >
      <span className="chat-message__avatar" aria-hidden="true">
        {isUser ? 'Tú' : 'IA'}
      </span>

      <div className="chat-message__body">
        <div className="chat-message__meta">
          <span className="chat-message__author">
            {isUser ? 'Tú' : 'Asistente'}
          </span>
          {isPending ? (
            <span className="chat-message__status">Enviando…</span>
          ) : (
            time && <time dateTime={message.createdAt}>{time}</time>
          )}
        </div>

        <div className="chat-message__bubble">
          <p>{message.content}</p>
        </div>

        {isFailed && (
          <div className="chat-message__error">
            <span>No se pudo enviar.</span>
            {onRetry && (
              <button
                type="button"
                className="chat-message__retry"
                onClick={() => onRetry(message)}
                disabled={disabled}
              >
                Reintentar
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
