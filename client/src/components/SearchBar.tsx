import { useRef } from 'react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  onClear: () => void
  taskInputRef?: React.RefObject<HTMLInputElement | null>
}

export const SearchBar = ({ value, onChange, onClear, taskInputRef }: SearchBarProps) => {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleClear = () => {
    onClear()
    inputRef.current?.focus()
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      onClear()
      taskInputRef?.current?.focus()
    }
  }

  return (
    <div role="search" className="relative w-full">
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Search tasks..."
        aria-label="Search tasks"
        className="w-full rounded-md border border-(--color-border) bg-(--color-surface) px-4 py-3 pr-10 text-base text-(--color-text-primary) placeholder-text-(--color-text-secondary) outline-none focus:ring-2 focus:ring-(--color-accent) focus:ring-offset-2"
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded text-(--color-text-secondary) hover:text-(--color-text-primary)"
        >
          ×
        </button>
      )}
    </div>
  )
}
