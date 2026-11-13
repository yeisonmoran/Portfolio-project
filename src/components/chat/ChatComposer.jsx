import { useRef, useState } from 'react'
import { Button } from '../ui/Button.jsx'

const MAX_MESSAGE_LENGTH = 2000

export function ChatComposer({
  onSend,
  disabled = false,
  isSending = false,
  suggestions = [],
}) {
  const [draft, setDraft] = useState('')
  const textareaRef = useRef(null)
  const trimmedDraft = draft.trim()
  const canSend = trimmedDraft.length > 0 && !disabled

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!canSend) return

    const message = trimmedDraft
    setDraft('')

    try {
      await onSend(message)
    } finally {
      textareaRef.current?.focus()
    }
  }

  const handleKeyDown = (event) => {
    if (
      event.key !== 'Enter' ||
      event.shiftKey ||
      event.nativeEvent.isComposing
    ) {
      return
    }

    event.preventDefault()
    event.currentTarget.form?.requestSubmit()
  }

  const handleSuggestion = (suggestion) => {
    setDraft(suggestion)
    textareaRef.current?.focus()
  }

  return (
    <form className="chat-composer" onSubmit={handleSubmit}>
      {suggestions.length > 0 && (
        <div className="chat-composer__suggestions">
          <span className="chat-composer__suggestions-label">
            Prueba con:
          </span>
          {suggestions.map((suggestion) => (
            <button
              type="button"
              className="chat-suggestion"
              key={suggestion}
              onClick={() => handleSuggestion(suggestion)}
              disabled={disabled}
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}

      <div className="chat-composer__field">
        <label className="sr-only" htmlFor="chat-message">
          Escribe tu mensaje
        </label>
        <textarea
          id="chat-message"
          ref={textareaRef}
          className="chat-composer__input"
          rows={3}
          maxLength={MAX_MESSAGE_LENGTH}
          placeholder="Pregunta por los proyectos, las tecnologías o la experiencia..."
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          aria-describedby="chat-composer-hint"
        />
        <span
          className={`chat-composer__count${draft.length > MAX_MESSAGE_LENGTH - 100 ? ' chat-composer__count--low' : ''}`}
          aria-hidden="true"
        >
          {draft.length}/{MAX_MESSAGE_LENGTH}
        </span>
      </div>

      <div className="chat-composer__footer">
        <p className="chat-composer__hint" id="chat-composer-hint">
          Enter envía · Shift + Enter hace un salto de línea
        </p>
        <div className="chat-composer__actions">
          <Button type="submit" disabled={!canSend}>
            {isSending ? 'Enviando…' : 'Enviar'}
          </Button>
        </div>
      </div>
    </form>
  )
}
