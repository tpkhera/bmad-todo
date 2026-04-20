import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi, describe, it, expect } from 'vitest'
import { TaskItem } from './TaskItem'
import type { TaskWithError } from '../types/task'

const baseTask: TaskWithError = {
  id: 1,
  text: 'Buy milk',
  completed: false,
  position: 1,
  created_at: '2026-01-01T00:00:00Z',
  updated_at: '2026-01-01T00:00:00Z',
}

const completedTask: TaskWithError = { ...baseTask, completed: true }

describe('TaskItem', () => {
  it('renders the task text', () => {
    render(<TaskItem task={baseTask} onToggle={vi.fn()} onDelete={vi.fn()} />)
    expect(screen.getByText('Buy milk')).toBeDefined()
  })

  it('has role="listitem"', () => {
    render(<TaskItem task={baseTask} onToggle={vi.fn()} onDelete={vi.fn()} />)
    expect(screen.getByRole('listitem')).toBeDefined()
  })

  it('renders unchecked checkbox for active task', () => {
    render(<TaskItem task={baseTask} onToggle={vi.fn()} onDelete={vi.fn()} />)
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox.getAttribute('aria-checked')).toBe('false')
  })

  it('renders checked checkbox for completed task', () => {
    render(<TaskItem task={completedTask} onToggle={vi.fn()} onDelete={vi.fn()} />)
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox.getAttribute('aria-checked')).toBe('true')
  })

  it('calls onToggle with task id when checkbox is clicked', async () => {
    const user = userEvent.setup()
    const onToggle = vi.fn()
    render(<TaskItem task={baseTask} onToggle={onToggle} onDelete={vi.fn()} />)
    await user.click(screen.getByRole('checkbox'))
    expect(onToggle).toHaveBeenCalledWith(1)
  })

  it('delete button has aria-label="Delete task"', () => {
    render(<TaskItem task={baseTask} onToggle={vi.fn()} onDelete={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Delete task' })).toBeDefined()
  })

  it('calls onDelete with task id when delete button is clicked', async () => {
    const user = userEvent.setup()
    const onDelete = vi.fn()
    render(<TaskItem task={baseTask} onToggle={vi.fn()} onDelete={onDelete} />)
    await user.click(screen.getByRole('button', { name: 'Delete task' }))
    expect(onDelete).toHaveBeenCalledWith(1)
  })

  it('shows ErrorBadge when task has an error', () => {
    const taskWithError: TaskWithError = { ...baseTask, error: 'Failed to delete' }
    render(<TaskItem task={taskWithError} onToggle={vi.fn()} onDelete={vi.fn()} />)
    expect(screen.getByRole('alert')).toBeDefined()
    expect(screen.getByText('Failed to delete')).toBeDefined()
  })

  it('does not show ErrorBadge when task has no error', () => {
    render(<TaskItem task={baseTask} onToggle={vi.fn()} onDelete={vi.fn()} />)
    expect(screen.queryByRole('alert')).toBeNull()
  })

  it('shows Retry button in ErrorBadge when onRetry is provided and task has error', async () => {
    const user = userEvent.setup()
    const onRetry = vi.fn()
    const taskWithError: TaskWithError = { ...baseTask, error: 'Failed to save' }
    render(<TaskItem task={taskWithError} onToggle={vi.fn()} onDelete={vi.fn()} onRetry={onRetry} />)
    await user.click(screen.getByRole('button', { name: 'Retry' }))
    expect(onRetry).toHaveBeenCalledWith(1)
  })

  it('shows drag handle button when isDragDisabled is false', () => {
    render(<TaskItem task={baseTask} onToggle={vi.fn()} onDelete={vi.fn()} isDragDisabled={false} />)
    expect(screen.getByRole('button', { name: 'Reorder task' })).toBeDefined()
  })

  it('hides drag handle when isDragDisabled is true', () => {
    render(<TaskItem task={baseTask} onToggle={vi.fn()} onDelete={vi.fn()} isDragDisabled={true} />)
    expect(screen.queryByRole('button', { name: 'Reorder task' })).toBeNull()
  })

  it('shows drag handle by default when isDragDisabled is not provided', () => {
    render(<TaskItem task={baseTask} onToggle={vi.fn()} onDelete={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Reorder task' })).toBeDefined()
  })

  it('delete button has minimum 44px touch target via min-h class', () => {
    render(<TaskItem task={baseTask} onToggle={vi.fn()} onDelete={vi.fn()} />)
    const deleteBtn = screen.getByRole('button', { name: 'Delete task' })
    expect(deleteBtn.className).toContain('min-h-[44px]')
  })
})
