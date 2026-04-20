import { test, expect } from '@playwright/test'

test.describe('Dark mode theme toggle', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('toggle button has correct aria attributes', async ({ page }) => {
    const toggle = page.getByRole('button', { name: 'Toggle dark mode' })
    await expect(toggle).toBeVisible()
    const pressed = await toggle.getAttribute('aria-pressed')
    expect(['true', 'false']).toContain(pressed)
  })

  test('clicking toggle switches dark class on html element', async ({ page }) => {
    const toggle = page.getByRole('button', { name: 'Toggle dark mode' })
    const htmlEl = page.locator('html')

    const wasDark = (await htmlEl.getAttribute('class'))?.includes('dark') ?? false
    await toggle.click()

    if (wasDark) {
      await expect(htmlEl).not.toHaveClass(/dark/)
    } else {
      await expect(htmlEl).toHaveClass(/dark/)
    }
  })

  test('theme preference persists after page reload', async ({ page }) => {
    const toggle = page.getByRole('button', { name: 'Toggle dark mode' })
    const htmlEl = page.locator('html')

    // Toggle to a known state (dark)
    const wasDark = (await htmlEl.getAttribute('class'))?.includes('dark') ?? false
    if (!wasDark) {
      await toggle.click()
      await expect(htmlEl).toHaveClass(/dark/)
    }

    await page.reload()
    await expect(page.locator('html')).toHaveClass(/dark/)
  })
})
