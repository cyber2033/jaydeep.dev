interface ToastProps {
  message: string | null
}

export function Toast({ message }: ToastProps) {
  if (!message) return null

  return (
    <div
      className="portfolio-toast"
      role="status"
      aria-live="polite"
    >
      <span className="portfolio-toast-badge" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="11" height="11" fill="none">
          <path
            d="M3.5 8.5L6.5 11.5L12.5 4.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span>{message}</span>
    </div>
  )
}
