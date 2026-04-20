import React from 'react'
import { ErrorBadge } from './ErrorBadge'
import type { TaskWithError } from '../types/task'

interface TaskItemProps {
  task: TaskWithError
  onToggle: (id: number) => void
  onDelete: (id: number) => void
  onRetry?: (id: number) => void
  dragHandleProps?: React.HTMLAttributes<HTMLButtonElement> & Record<string, unknown>
  isDragging?: boolean
  isDragDisabled?: boolean
  style?: React.CSSProperties
}

export const TaskItem = React.forwardRef<HTMLLIElement, TaskItemProps>(
  ({ task, onToggle, onDelete, onRetry, dragHandleProps, isDragging, isDragDisabled, style }, ref) => {
    return (
      <li
        ref={ref}
        role="listitem"
        style={style}
        className={`group flex min-h-[44px] items-center gap-3 px-4 py-3 transition-shadow duration-(--transition-fast) ${
          isDragging ? 'z-10 shadow-lg opacity-80 scale-[1.02]' : ''
        }`}
      >
        {!isDragDisabled && (
          <button
            type="button"
            aria-label="Reorder task"
            className="flex h-5 w-5 flex-shrink-0 cursor-grab items-center justify-center text-(--color-text-secondary) opacity-0 transition-opacity duration-(--transition-fast) group-hover:opacity-100 focus:opacity-100 active:cursor-grabbing"
            {...dragHandleProps}
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4 fill-current" aria-hidden="true">
              <circle cx="5" cy="4" r="1.5" />
              <circle cx="11" cy="4" r="1.5" />
              <circle cx="5" cy="8" r="1.5" />
              <circle cx="11" cy="8" r="1.5" />
              <circle cx="5" cy="12" r="1.5" />
              <circle cx="11" cy="12" r="1.5" />
            </svg>
          </button>
        )}

        <button
          type="button"
          role="checkbox"
          aria-checked={task.completed}
          aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
          onClick={() => onToggle(task.id)}
          className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-(--transition-fast) ${
            task.completed
              ? 'border-(--color-success) bg-(--color-success)'
              : 'border-(--color-border) bg-transparent hover:border-(--color-accent)'
          }`}
        >
          {task.completed && (
            <svg
              className="h-3 w-3 text-white"
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 6l3 3 5-5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>

        <span
          className={`flex-1 text-sm transition-colors duration-(--transition-normal) ${
            task.completed
              ? 'text-(--color-text-completed) line-through opacity-60'
              : 'text-(--color-text-primary)'
          }`}
        >
          {task.text}
        </span>

        {task.error && <ErrorBadge error={task.error} onRetry={onRetry ? () => onRetry(task.id) : undefined} />}

        <button
          type="button"
          aria-label="Delete task"
          onClick={() => onDelete(task.id)}
          className="flex min-h-[44px] min-w-[44px] items-center justify-center text-lg text-(--color-text-secondary) opacity-0 transition-opacity duration-(--transition-fast) hover:text-(--color-error) group-hover:opacity-100 focus:opacity-100"
        >
          ×
        </button>
      </li>
    )
  },
)

TaskItem.displayName = 'TaskItem'

