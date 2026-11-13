export function ChatTypingIndicator() {
  return (
    <div className="chat-message chat-message--assistant chat-typing" role="status">
      <span className="chat-message__avatar" aria-hidden="true">
        IA
      </span>

      <div className="chat-message__body">
        <span className="chat-message__author">Asistente</span>
        <div className="chat-message__bubble chat-typing__bubble" aria-hidden="true">
          <span className="chat-typing__dot" />
          <span className="chat-typing__dot" />
          <span className="chat-typing__dot" />
        </div>
        <span className="sr-only">El asistente está escribiendo…</span>
      </div>
    </div>
  )
}
