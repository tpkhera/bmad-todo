import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { EmptyState } from './EmptyState'

describe('EmptyState', () => {
  it('renders the default empty state message', () => {
    render(<EmptyState />)
    expect(screen.getByText('Add your first task...')).toBeDefined()
  })

  it('renders a custom message when provided', () => {
    render(<EmptyState message="No tasks match your search" />)
    expect(screen.getByText('No tasks match your search')).toBeDefined()
  })

  it('has role="status"', () => {
    render(<EmptyState />)
    expect(screen.getByRole('status')).toBeDefined()
  })

  it('has aria-live="polite"', () => {
    render(<EmptyState />)
    expect(screen.getByRole('status').getAttribute('aria-live')).toBe('polite')
  })
})
