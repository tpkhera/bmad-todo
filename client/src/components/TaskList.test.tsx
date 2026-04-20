import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi, describe, it, expect } from 'vitest'
import { TaskList } from './TaskList'
import type { TaskWithError } from '../types/task'

vi.mock('@dnd-kit/core', () => ({
  DndContext: ({ children }: { children: React.ReactNode }) => React.createElement(React.Fragment, null, children),
  PointerSensor: vi.fn(),
  KeyboardSensor: vi.fn(),
  TouchSensor: vi.fn(),
  useSensor: vi.fn(),
  useSensors: vi.fn(() => []),
  DragOverlay: () => null,
}))

vi.mock('@dnd-kit/sortable', () => ({
  SortableContext: ({ children }: { children: React.ReactNode }) => React.createElement(React.Fragment, null, children),
  useSortable: () => ({
    attributes: {},
    listeners: {},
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

const tasks: TaskWithError[] = [
  { id: 1, text: 'First task', completed: false, position: 1, created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z' },
  { id: 2, text: 'Second task', completed: true, position: 2, created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z' },
]

describe('TaskList', () => {
  it('renders LoadingState when isLoading is true', () => {
    render(React.createElement(TaskList, { tasks: [], isLoading: true, onToggle: vi.fn(), onDelete: vi.fn(), onReorder: vi.fn() }))
    expect(screen.getByRole('list', { name: 'Task list' })).toBeDefined()
    expect(screen.getByRole('list').getAttribute('aria-busy')).toBe('true')
  })

  it('renders EmptyState when isLoading is false and tasks is empty', () => {
    render(React.createElement(TaskList, { tasks: [], isLoading: false, onToggle: vi.fn(), onDelete: vi.fn(), onReorder: vi.fn() }))
    expect(screen.getByText('Add your first task...')).toBeDefined()
  })

  it('renders a list with role="list" when tasks exist', () => {
    render(React.createElement(TaskList, { tasks, isLoading: false, onToggle: vi.fn(), onDelete: vi.fn(), onReorder: vi.fn() }))
    expect(screen.getByRole('list', { name: 'Task list' })).toBeDefined()
  })

  it('renders one TaskItem per task', () => {
    render(React.createElement(TaskList, { tasks, isLoading: false, onToggle: vi.fn(), onDelete: vi.fn(), onReorder: vi.fn() }))
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
  })

  it('renders all task texts', () => {
    render(React.createElement(TaskList, { tasks, isLoading: false, onToggle: vi.fn(), onDelete: vi.fn(), onReorder: vi.fn() }))
    expect(screen.getByText('First task')).toBeDefined()
    expect(screen.getByText('Second task')).toBeDefined()
  })

  it('passes onToggle through to TaskItem', async () => {
    const user = userEvent.setup()
    const onToggle = vi.fn()
    render(React.createElement(TaskList, { tasks, isLoading: false, onToggle, onDelete: vi.fn(), onReorder: vi.fn() }))
    await user.click(screen.getAllByRole('checkbox')[0])
    expect(onToggle).toHaveBeenCalledWith(1)
  })

  it('passes onDelete through to TaskItem', async () => {
    const user = userEvent.setup()
    const onDelete = vi.fn()
    render(React.createElement(TaskList, { tasks, isLoading: false, onToggle: vi.fn(), onDelete, onReorder: vi.fn() }))
    await user.click(screen.getAllByRole('button', { name: 'Delete task' })[0])
    expect(onDelete).toHaveBeenCalledWith(1)
  })

  it('has polite aria-live region', () => {
    render(React.createElement(TaskList, { tasks, isLoading: false, onToggle: vi.fn(), onDelete: vi.fn(), onReorder: vi.fn() }))
    expect(document.querySelector('[aria-live="polite"]')).not.toBeNull()
  })

  it('announces singular task in live region', () => {
    render(React.createElement(TaskList, { tasks: [tasks[0]], isLoading: false, onToggle: vi.fn(), onDelete: vi.fn(), onReorder: vi.fn() }))
    expect(document.querySelector('[aria-live="polite"]')?.textContent).toBe('1 task')
  })

  it('has assertive aria-live region when a task has an error', () => {
    const tasksWithError = [{ ...tasks[0], error: 'Failed to delete' }, tasks[1]]
    render(React.createElement(TaskList, { tasks: tasksWithError, isLoading: false, onToggle: vi.fn(), onDelete: vi.fn(), onReorder: vi.fn() }))
    const r = document.querySelector('[aria-live="assertive"]')
    expect(r).not.toBeNull()
    expect(r?.textContent).toBe('Failed to delete')
  })

  it('hides drag handles when isSearchActive is true', () => {
    render(React.createElement(TaskList, { tasks, isLoading: false, isSearchActive: true, onToggle: vi.fn(), onDelete: vi.fn(), onReorder: vi.fn() }))
    expect(screen.queryAllByRole('button', { name: 'Reorder task' })).toHaveLength(0)
  })

  it('shows drag handles when isSearchActive is false', () => {
    render(React.createElement(TaskList, { tasks, isLoading: false, isSearchActive: false, onToggle: vi.fn(), onDelete: vi.fn(), onReorder: vi.fn() }))
    expect(screen.getAllByRole('button', { name: 'Reorder task' })).toHaveLength(2)
  })
})
