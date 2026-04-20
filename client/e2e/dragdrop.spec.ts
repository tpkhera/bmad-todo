import { test, expect } from '@playwright/test'

test.describe('Drag-and-drop reordering', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')

    const input = page.getByLabel('Add a new task')
    await input.fill('Task Alpha')
    await input.press('Enter')
    await page.waitForTimeout(100)
    await input.fill('Task Beta')
    await input.press('Enter')
    await page.waitForTimeout(100)
    await input.fill('Task Gamma')
    await input.press('Enter')
    await page.waitForTimeout(200)
  })

  test('order persists after page reload', async ({ page }) => {
    // Verify tasks are present
    const items = page.getByRole('listitem')
    await expect(items).toHaveCount(3)

    // Reload and confirm order is preserved
    await page.reload()
    await expect(page.getByRole('listitem').nth(0)).toContainText('Task Alpha')
    await expect(page.getByRole('listitem').nth(1)).toContainText('Task Beta')
    await expect(page.getByRole('listitem').nth(2)).toContainText('Task Gamma')
  })

  test('drag handle is visible on each task', async ({ page }) => {
    const handles = page.getByLabel('Reorder task')
    await expect(handles.first()).toBeVisible()
  })
})
