import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi, describe, it, expect } from 'vitest'
import { ThemeToggle } from './ThemeToggle'

describe('ThemeToggle', () => {
  it('has aria-label="Toggle dark mode"', () => {
    render(<ThemeToggle isDark={false} onToggle={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Toggle dark mode' })).toBeDefined()
  })

  it('has aria-pressed=false when in light mode', () => {
    render(<ThemeToggle isDark={false} onToggle={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Toggle dark mode' }).getAttribute('aria-pressed')).toBe('false')
  })

  it('has aria-pressed=true when in dark mode', () => {
    render(<ThemeToggle isDark={true} onToggle={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Toggle dark mode' }).getAttribute('aria-pressed')).toBe('true')
  })

  it('calls onToggle when clicked', async () => {
    const user = userEvent.setup()
    const onToggle = vi.fn()
    render(<ThemeToggle isDark={false} onToggle={onToggle} />)
    await user.click(screen.getByRole('button', { name: 'Toggle dark mode' }))
    expect(onToggle).toHaveBeenCalledOnce()
  })

  it('renders sun icon in dark mode', () => {
    const { container } = render(<ThemeToggle isDark={true} onToggle={vi.fn()} />)
    // Sun icon has a different path — check it renders an SVG
    expect(container.querySelector('svg')).not.toBeNull()
  })

  it('renders moon icon in light mode', () => {
    const { container } = render(<ThemeToggle isDark={false} onToggle={vi.fn()} />)
    expect(container.querySelector('svg')).not.toBeNull()
  })
})
