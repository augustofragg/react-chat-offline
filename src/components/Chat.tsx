import { useState } from 'react'
import type { Message, Sender } from '../types/message'
import ChatInput from './ChatInput'
import MessageList from './MessageList'

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [text, setText] = useState('')
  const [sender, setSender] = useState<Sender>('user')

  function handleSend() {
    const trimmedText = text.trim()
    if (!trimmedText) return

    const message: Message = {
      id: crypto.randomUUID(),
      text,
      sender,
    }

    setMessages((currentMessages) => [...currentMessages, message])
    setText('')
  }

  function handleToggleSender() {
    setSender((currentSender) =>
      currentSender === 'user' ? 'robot' : 'user',
    )
  }

  return (
    <main className="h-dvh bg-stone-200 p-4">
      <div className="mx-auto flex h-full max-w-2xl flex-col overflow-hidden bg-stone-100">
        <MessageList messages={messages} />
        <ChatInput
          text={text}
          sender={sender}
          onTextChange={setText}
          onSend={handleSend}
          onToggleSender={handleToggleSender}
        />
      </div>
    </main>
  )
}
