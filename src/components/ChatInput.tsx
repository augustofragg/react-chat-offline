import { useEffect, useRef } from 'react'
import type { KeyboardEvent } from 'react'
import type { Sender } from '../types/message'
import SenderToggle from './SenderToggle'

type ChatInputProps = {
  text: string
  sender: Sender
  onTextChange: (text: string) => void
  onSend: () => void
  onToggleSender: () => void
}

export default function ChatInput({
  text,
  sender,
  onTextChange,
  onSend,
  onToggleSender,
}: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const textarea = textareaRef.current
    if (!textarea) return

    textarea.style.height = 'auto'
    textarea.style.overflowY = 'hidden'

    const nextHeight = Math.min(textarea.scrollHeight, 144)
    textarea.style.height = `${Math.max(nextHeight, 24)}px`

    if (textarea.scrollHeight > 144) {
      textarea.style.overflowY = 'auto'
    }
  }, [text])

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key.toLowerCase() === 'enter' && !event.shiftKey) {
      event.preventDefault()
      onSend()
    }
  }

  return (
    <div className="border-t border-stone-200 bg-stone-100 p-4">
      <div
        className={`flex items-end gap-2 rounded-lg border-2 bg-white p-2 shadow-sm transition-colors ${
          sender === 'robot' ? 'border-purple-500' : 'border-stone-300'
        }`}
      >
        <SenderToggle sender={sender} onToggle={onToggleSender} />
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(event) => onTextChange(event.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          placeholder="Digite uma mensagem..."
          className="min-h-6 max-h-36 flex-1 resize-none overflow-y-auto bg-transparent py-1 text-sm leading-6 text-stone-900 outline-none placeholder:text-stone-400"
        />

        <button
          type="button"
          onClick={onSend}
          disabled={text.trim() === ''}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-stone-800 text-white transition-colors disabled:cursor-not-allowed disabled:bg-stone-300"
          aria-label="Enviar"
          title="Enviar"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="m5 12 14-7-7 14-2-5-5-2Z" />
          </svg>
        </button>
      </div>
    </div>
  )
}
