import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi, describe, it, expect } from 'vitest'
import { SortableTaskItem } from './SortableTaskItem'
import type { TaskWithError } from '../types/task'

vi.mock('@dnd-kit/sortable', () => ({
  useSortable: () => ({
    attributes: { 'data-testid': 'sortable-attrs' },
    listeners: { onPointerDown: vi.fn() },
    setNodeRef: vi.fn(),
    transform: null,
    transition: undefined,
    isDragging: false,
  }),
  sortableKeyboardCoordinates: vi.fn(),
  verticalListSortingStrategy: vi.fn(),
}))

vi.mock('@dnd-kit/utilities', () => ({
  CSS: { Transform: { toString: () => '' } },
}))

const baseTask: TaskWithError = {
  id: 1,
  text: 'Buy milk',
  completed: false,
  position: 1,
  created_at: '2026-01-01T00:00:00Z',
  updated_at: '2026-01-01T00:00:00Z',
}

describe('SortableTaskItem', () => {
  it('renders the task text', () => {
    render(<SortableTaskItem task={baseTask} onToggle={vi.fn()} onDelete={vi.fn()} />)
    expect(screen.getByText('Buy milk')).toBeDefined()
  })

  it('renders the drag handle when drag is not disabled', () => {
    render(<SortableTaskItem task={baseTask} onToggle={vi.fn()} onDelete={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Reorder task' })).toBeDefined()
  })

  it('does not render drag handle when isDragDisabled is true', () => {
    render(
      <SortableTaskItem task={baseTask} onToggle={vi.fn()} onDelete={vi.fn()} isDragDisabled />,
    )
    expect(screen.queryByRole('button', { name: 'Reorder task' })).toBeNull()
  })

  it('calls onToggle when checkbox is clicked', async () => {
    const user = userEvent.setup()
    const onToggle = vi.fn()
    render(<SortableTaskItem task={baseTask} onToggle={onToggle} onDelete={vi.fn()} />)
    await user.click(screen.getByRole('checkbox'))
    expect(onToggle).toHaveBeenCalledWith(1)
  })

  it('calls onDelete when delete button is clicked', async () => {
    const user = userEvent.setup()
    const onDelete = vi.fn()
    render(<SortableTaskItem task={baseTask} onToggle={vi.fn()} onDelete={onDelete} />)
    await user.click(screen.getByRole('button', { name: 'Delete task' }))
    expect(onDelete).toHaveBeenCalledWith(1)
  })
})
