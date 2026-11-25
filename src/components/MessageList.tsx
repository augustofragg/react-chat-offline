import { useEffect, useRef } from 'react'
import type { Message } from '../types/message'
import MessageBubble from './MessageBubble'

type MessageListProps = {
  messages: Message[]
}

export default function MessageList({ messages }: MessageListProps) {
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <section className="flex-1 overflow-y-auto p-4 pb-2">
      {messages.length === 0 ? (
        <div className="flex h-full items-center justify-center text-sm text-stone-500">
          Nenhuma mensagem ainda. Envie a primeira!
        </div>
      ) : (
        <div className="flex min-h-full flex-col justify-end gap-2">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
        </div>
      )}
      <div ref={endRef} />
    </section>
  )
}
