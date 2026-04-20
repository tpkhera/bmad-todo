interface ErrorBadgeProps {
  error: string
  onRetry?: () => void
}

export const ErrorBadge = ({ error, onRetry }: ErrorBadgeProps) => (
  <span
    role="alert"
    className="inline-flex items-center gap-2 rounded px-2 py-0.5 text-xs font-medium text-(--color-error) bg-red-50"
  >
    <span>{error}</span>
    {onRetry && (
      <button
        type="button"
        onClick={onRetry}
        className="underline hover:no-underline focus:outline-none"
        aria-label="Retry"
      >
        Retry
      </button>
    )}
  </span>
)
