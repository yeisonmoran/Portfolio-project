import { ChatMessage } from './ChatMessage.jsx'

export function ChatMessageList({ messages, onRetry, disabled = false }) {
  return (
    <div className="chat-messages">
      {messages.map((message) => (
        <ChatMessage
          key={message.id}
          message={message}
          onRetry={onRetry}
          disabled={disabled}
        />
      ))}
    </div>
  )
}
