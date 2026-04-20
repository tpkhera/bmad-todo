import { test, expect } from '@playwright/test'

test.describe('Real-time search and filter', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')

    const input = page.getByLabel('Add a new task')
    await input.fill('Buy milk')
    await input.press('Enter')
    await page.waitForTimeout(100)
    await input.fill('Buy eggs')
    await input.press('Enter')
    await page.waitForTimeout(100)
    await input.fill('Read a book')
    await input.press('Enter')
    await page.waitForTimeout(200)
  })

  test('filters tasks in real-time as user types', async ({ page }) => {
    const search = page.getByRole('searchbox', { name: 'Search tasks' })
    await search.fill('Buy')

    await expect(page.getByText('Buy milk')).toBeVisible()
    await expect(page.getByText('Buy eggs')).toBeVisible()
    await expect(page.getByText('Read a book')).not.toBeVisible()
  })

  test('shows no-results empty state when nothing matches', async ({ page }) => {
    const search = page.getByRole('searchbox', { name: 'Search tasks' })
    await search.fill('xyznotexist')

    await expect(page.getByText(/no tasks match your search/i)).toBeVisible()
  })

  test('clears search with clear button', async ({ page }) => {
    const search = page.getByRole('searchbox', { name: 'Search tasks' })
    await search.fill('Buy')

    await page.getByRole('button', { name: 'Clear search' }).click()
    await expect(search).toHaveValue('')
    await expect(page.getByText('Read a book')).toBeVisible()
  })

  test('clears search with Escape key', async ({ page }) => {
    const search = page.getByRole('searchbox', { name: 'Search tasks' })
    await search.fill('Buy')
    await search.press('Escape')

    await expect(search).toHaveValue('')
    await expect(page.getByText('Read a book')).toBeVisible()
  })
})
