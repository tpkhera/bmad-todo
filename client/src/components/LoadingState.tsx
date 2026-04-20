export const LoadingState = () => (
  <ul role="list" aria-label="Task list" aria-busy="true" aria-live="polite">
    {[1, 2, 3].map((i) => (
      <li key={i} className="flex min-h-[44px] items-center gap-3 px-4 py-3">
        <div className="h-5 w-5 flex-shrink-0 animate-pulse rounded-full bg-(--color-surface-alt)" />
        <div
          className="h-4 animate-pulse rounded bg-(--color-surface-alt)"
          style={{ width: `${40 + i * 15}%` }}
        />
      </li>
    ))}
  </ul>
)
