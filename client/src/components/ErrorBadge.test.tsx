import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi, describe, it, expect } from 'vitest'
import { ErrorBadge } from './ErrorBadge'

describe('ErrorBadge', () => {
  it('renders the error message', () => {
    render(<ErrorBadge error="Failed to save" />)
    expect(screen.getByText('Failed to save')).toBeDefined()
  })

  it('has role="alert"', () => {
    render(<ErrorBadge error="Something went wrong" />)
    expect(screen.getByRole('alert')).toBeDefined()
  })

  it('does not show Retry button when onRetry is not provided', () => {
    render(<ErrorBadge error="Network error" />)
    expect(screen.queryByRole('button', { name: 'Retry' })).toBeNull()
  })

  it('shows Retry button when onRetry is provided', () => {
    render(<ErrorBadge error="Network error" onRetry={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Retry' })).toBeDefined()
  })

  it('calls onRetry when Retry button is clicked', async () => {
    const user = userEvent.setup()
    const onRetry = vi.fn()
    render(<ErrorBadge error="Network error" onRetry={onRetry} />)
    await user.click(screen.getByRole('button', { name: 'Retry' }))
    expect(onRetry).toHaveBeenCalledOnce()
  })
})
