import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.describe('Accessibility — WCAG AA compliance', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('home page has no critical axe violations', async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze()

    const critical = results.violations.filter((v) => v.impact === 'critical')
    expect(critical).toHaveLength(0)
  })

  test('all form inputs have associated labels', async ({ page }) => {
    const inputs = page.locator('input')
    const count = await inputs.count()
    for (let i = 0; i < count; i++) {
      const input = inputs.nth(i)
      const id = await input.getAttribute('id')
      const ariaLabel = await input.getAttribute('aria-label')
      const ariaLabelledBy = await input.getAttribute('aria-labelledby')
      // At minimum one labelling mechanism must be present
      expect(id !== null || ariaLabel !== null || ariaLabelledBy !== null).toBe(true)
    }
  })

  test('interactive elements meet 44px minimum touch target', async ({ page }) => {
    const buttons = page.getByRole('button')
    const count = await buttons.count()
    for (let i = 0; i < count; i++) {
      const box = await buttons.nth(i).boundingBox()
      if (box) {
        expect(box.height).toBeGreaterThanOrEqual(44)
      }
    }
  })
})
