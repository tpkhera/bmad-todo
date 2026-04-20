import React, { useState, useRef, useEffect, useImperativeHandle } from 'react'

interface TaskInputProps {
  addTask: (text: string) => void
}

export const TaskInput = React.forwardRef<HTMLInputElement, TaskInputProps>(
  ({ addTask }, forwardedRef) => {
  const [value, setValue] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useImperativeHandle(forwardedRef, () => inputRef.current!)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return
    const trimmed = value.trim()
    if (!trimmed) return
    addTask(trimmed)
    setValue('')
    inputRef.current?.focus()
  }

  const remaining = 255 - value.length
  const showCounter = value.length > 200
  const atLimit = value.length >= 255

  return (
    <div className="relative w-full">
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        maxLength={255}
        placeholder="Add a task..."
        aria-label="Add a new task"
        className="w-full rounded-md border border-(--color-border) bg-(--color-surface) px-4 py-3 text-base text-(--color-text-primary) placeholder-text-(--color-text-secondary) outline-none focus:ring-2 focus:ring-(--color-accent) focus:ring-offset-2"
      />
      {showCounter && (
        <span
          className={`absolute right-3 top-1/2 -translate-y-1/2 text-sm ${atLimit ? 'text-(--color-error)' : 'text-(--color-text-secondary)'}`}
        >
          {remaining} remaining
        </span>
      )}
    </div>
  )
})

TaskInput.displayName = 'TaskInput'

