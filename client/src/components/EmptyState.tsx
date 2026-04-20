interface EmptyStateProps {
  message?: string
}

export const EmptyState = ({ message = 'Add your first task...' }: EmptyStateProps) => (
  <div
    className="flex flex-col items-center justify-center px-4 py-12 text-center"
    role="status"
    aria-live="polite"
  >
    <p className="text-base text-(--color-text-secondary)">{message}</p>
  </div>
)
