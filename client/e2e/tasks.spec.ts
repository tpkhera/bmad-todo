import { test, expect } from '@playwright/test'

test.describe('Task CRUD operations', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('adds a new task', async ({ page }) => {
    const input = page.getByLabel('Add a new task')
    await input.fill('Buy groceries')
    await input.press('Enter')
    await expect(page.getByText('Buy groceries')).toBeVisible()
  })

  test('marks a task as complete', async ({ page }) => {
    const input = page.getByLabel('Add a new task')
    await input.fill('Complete me')
    await input.press('Enter')

    const checkbox = page.getByRole('checkbox', { name: /complete me/i })
    await checkbox.click()
    await expect(checkbox).toBeChecked()
  })

  test('deletes a task', async ({ page }) => {
    const input = page.getByLabel('Add a new task')
    await input.fill('Delete me')
    await input.press('Enter')

    const item = page.getByText('Delete me')
    await item.hover()
    await page.getByRole('button', { name: /delete task/i }).click()
    await expect(item).not.toBeVisible()
  })

  test('shows empty state when no tasks exist', async ({ page }) => {
    await expect(page.getByText(/add your first task/i)).toBeVisible()
  })

  test('prevents adding empty task', async ({ page }) => {
    const input = page.getByLabel('Add a new task')
    await input.press('Enter')
    // List should still show empty state — no empty task added
    await expect(page.getByText(/add your first task/i)).toBeVisible()
  })
})
