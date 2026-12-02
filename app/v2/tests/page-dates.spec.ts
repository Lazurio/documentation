import { expect, test } from '@playwright/test'

test('every published page renders one localized update date', async ({ page, request }) => {
  const index = await request.get('/content-index.json')
  expect(index.ok()).toBe(true)
  const { documents } = await index.json()

  for (const document of documents) {
    const response = await request.get(document.route)
    expect(response.ok(), document.route).toBe(true)
    const dates = await page.evaluate((html) => {
      const parsed = new DOMParser().parseFromString(html, 'text/html')
      return {
        updated: [...parsed.querySelectorAll('.page-dates time')].map((time) => ({
          value: time.getAttribute('datetime'),
          label: time.closest('.page-dates')?.textContent?.trim().split(':')[0],
        })),
        factualReviewCount: parsed.querySelectorAll('time[data-reviewed]').length,
      }
    }, await response.text())

    expect(dates, document.route).toEqual({
      updated: [{
        value: document.updatedAt,
        label: document.locale === 'cs' ? 'Poslední aktualizace' : 'Last updated',
      }],
      factualReviewCount: 0,
    })
  }
})

test('the update date is visible on the hero and on regular pages', async ({ page }) => {
  for (const route of ['/cs/', '/en/', '/cs/reference/', '/en/reference/']) {
    await page.goto(route, { waitUntil: 'domcontentloaded' })
    await expect(page.locator('time[data-updated]'), route).toBeVisible()
  }
})
