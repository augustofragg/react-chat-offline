import type { Sender } from '../types/message'

type SenderToggleProps = {
  sender: Sender
  onToggle: () => void
}

export default function SenderToggle({
  sender,
  onToggle,
}: SenderToggleProps) {
  const isUser = sender === 'user'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Remetente atual: ${isUser ? 'Usuário' : 'Robô'}`}
      aria-pressed={!isUser}
      title={`Alternar para ${isUser ? 'Robô' : 'Usuário'}`}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-stone-700 transition-colors hover:bg-stone-100"
    >
      {isUser ? (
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
          <circle cx="12" cy="8" r="4" />
          <path d="M5 21a7 7 0 0 1 14 0" />
        </svg>
      ) : (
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
          <rect x="3" y="8" width="18" height="11" rx="3" />
          <path d="M12 8V4M9 4h6M8 12h.01M16 12h.01M8 15h8" />
        </svg>
      )}
    </button>
  )
}
