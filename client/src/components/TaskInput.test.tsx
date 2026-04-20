import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi, describe, it, expect } from 'vitest'
import { TaskInput } from './TaskInput'

describe('TaskInput', () => {
  it('renders with correct placeholder', () => {
    render(<TaskInput addTask={vi.fn()} />)
    expect(screen.getByPlaceholderText('Add a task...')).toBeDefined()
  })

  it('has aria-label "Add a new task"', () => {
    render(<TaskInput addTask={vi.fn()} />)
    expect(screen.getByRole('textbox', { name: 'Add a new task' })).toBeDefined()
  })

  it('auto-focuses on mount', () => {
    render(<TaskInput addTask={vi.fn()} />)
    expect(document.activeElement).toBe(screen.getByRole('textbox'))
  })

  it('calls addTask with trimmed text on Enter and clears input', async () => {
    const user = userEvent.setup()
    const addTask = vi.fn()
    render(<TaskInput addTask={addTask} />)
    const input = screen.getByRole('textbox')
    await user.type(input, '  Buy milk  ')
    await user.keyboard('{Enter}')
    expect(addTask).toHaveBeenCalledWith('Buy milk')
    expect((input as HTMLInputElement).value).toBe('')
  })

  it('does not call addTask when Enter pressed on empty input', async () => {
    const user = userEvent.setup()
    const addTask = vi.fn()
    render(<TaskInput addTask={addTask} />)
    await user.keyboard('{Enter}')
    expect(addTask).not.toHaveBeenCalled()
  })

  it('does not call addTask when Enter pressed on whitespace-only input', async () => {
    const user = userEvent.setup()
    const addTask = vi.fn()
    render(<TaskInput addTask={addTask} />)
    const input = screen.getByRole('textbox')
    await user.type(input, '   ')
    await user.keyboard('{Enter}')
    expect(addTask).not.toHaveBeenCalled()
  })

  it('does not show counter when text length <= 200', async () => {
    const user = userEvent.setup()
    render(<TaskInput addTask={vi.fn()} />)
    const input = screen.getByRole('textbox')
    await user.type(input, 'a'.repeat(10))
    expect(screen.queryByText(/remaining/)).toBeNull()
  })

  it('shows counter when text length > 200', async () => {
    const user = userEvent.setup()
    render(<TaskInput addTask={vi.fn()} />)
    const input = screen.getByRole('textbox')
    await user.type(input, 'a'.repeat(201))
    expect(screen.getByText('54 remaining')).toBeDefined()
  })

  it('shows "0 remaining" counter at 255 chars', async () => {
    const user = userEvent.setup()
    render(<TaskInput addTask={vi.fn()} />)
    const input = screen.getByRole('textbox')
    await user.type(input, 'a'.repeat(255))
    expect(screen.getByText('0 remaining')).toBeDefined()
  })

  it('enforces maxLength of 255', () => {
    render(<TaskInput addTask={vi.fn()} />)
    const input = screen.getByRole('textbox') as HTMLInputElement
    expect(input.maxLength).toBe(255)
  })
})
