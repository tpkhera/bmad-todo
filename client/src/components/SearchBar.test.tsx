import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi, describe, it, expect } from 'vitest'
import { SearchBar } from './SearchBar'

describe('SearchBar', () => {
  it('has role="search" wrapper', () => {
    render(<SearchBar value="" onChange={vi.fn()} onClear={vi.fn()} />)
    expect(screen.getByRole('search')).toBeDefined()
  })

  it('input has aria-label="Search tasks"', () => {
    render(<SearchBar value="" onChange={vi.fn()} onClear={vi.fn()} />)
    expect(screen.getByRole('searchbox', { name: 'Search tasks' })).toBeDefined()
  })

  it('renders placeholder "Search tasks..."', () => {
    render(<SearchBar value="" onChange={vi.fn()} onClear={vi.fn()} />)
    expect(screen.getByPlaceholderText('Search tasks...')).toBeDefined()
  })

  it('calls onChange with each character typed', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<SearchBar value="" onChange={onChange} onClear={vi.fn()} />)
    await user.type(screen.getByRole('searchbox'), 'milk')
    expect(onChange).toHaveBeenCalledTimes(4)
    expect(onChange).toHaveBeenNthCalledWith(1, 'm')
    expect(onChange).toHaveBeenNthCalledWith(4, 'k')
  })

  it('does not show clear button when value is empty', () => {
    render(<SearchBar value="" onChange={vi.fn()} onClear={vi.fn()} />)
    expect(screen.queryByRole('button', { name: 'Clear search' })).toBeNull()
  })

  it('shows clear button when value is non-empty', () => {
    render(<SearchBar value="milk" onChange={vi.fn()} onClear={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Clear search' })).toBeDefined()
  })

  it('calls onClear when clear button is clicked', async () => {
    const user = userEvent.setup()
    const onClear = vi.fn()
    render(<SearchBar value="milk" onChange={vi.fn()} onClear={onClear} />)
    await user.click(screen.getByRole('button', { name: 'Clear search' }))
    expect(onClear).toHaveBeenCalledOnce()
  })

  it('calls onClear when Escape key is pressed', async () => {
    const user = userEvent.setup()
    const onClear = vi.fn()
    render(<SearchBar value="milk" onChange={vi.fn()} onClear={onClear} />)
    await user.click(screen.getByRole('searchbox'))
    await user.keyboard('{Escape}')
    expect(onClear).toHaveBeenCalledOnce()
  })
})
