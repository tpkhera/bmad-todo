import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { LoadingState } from './LoadingState'

describe('LoadingState', () => {
  it('renders a list with aria-label="Task list"', () => {
    render(<LoadingState />)
    expect(screen.getByRole('list', { name: 'Task list' })).toBeDefined()
  })

  it('has aria-busy="true"', () => {
    render(<LoadingState />)
    expect(screen.getByRole('list').getAttribute('aria-busy')).toBe('true')
  })

  it('renders 3 skeleton rows', () => {
    render(<LoadingState />)
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
  })
})
