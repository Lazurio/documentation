import { expect, test } from '@playwright/test'
import { announcement } from '../src/announcement'

for (const locale of ['en', 'cs'] as const) {
  test(`${locale} pages show the announcement bar and remember closing it`, async ({ page }) => {
    const copy = announcement.locales[locale]
    await page.goto(`/${locale}/it-administrators/`)
    const bar = page.getByRole('complementary', { name: copy.regionLabel })
    await expect(bar).toBeVisible()
    await expect(bar.getByRole('link', { name: copy.linkText })).toHaveAttribute('href', copy.href)

    await bar.getByRole('button', { name: copy.closeLabel }).click()
    await expect(bar).toBeHidden()
    await page.goto(`/${locale}/`)
    await expect(page.locator('[data-lz-announcement]')).toBeHidden()
  })
}

test('the announcement bar fits a 320 px screen without horizontal scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  for (const route of ['/en/guide/', '/cs/guide/']) {
    await page.goto(route)
    await expect(page.locator('[data-lz-announcement]')).toBeVisible()
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBeLessThanOrEqual(0)
  }
})

test('the announcement stays visible when storage is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked') } })
  })
  await page.goto('/en/')
  const bar = page.locator('[data-lz-announcement]')
  await expect(bar).toBeVisible()
  await bar.getByRole('button', { name: announcement.locales.en.closeLabel }).click()
  await expect(bar).toBeHidden()
})

test('announcement clicks are measured only after analytics consent', async ({ page }) => {
  await page.route('https://www.googletagmanager.com/**', (route) => route.fulfill({ status: 204, body: '' }))
  const clickAnnouncement = () => page.evaluate(() => {
    const link = document.querySelector('a[data-analytics-event="Announcement Click"]')
    if (!(link instanceof HTMLAnchorElement)) throw new Error('announcement link is missing')
    link.addEventListener('click', (event) => event.preventDefault(), { once: true })
    link.click()
    const dataLayer = (window as Window & { dataLayer?: unknown[][] }).dataLayer ?? []
    return dataLayer.filter((entry) => entry[0] === 'event' && entry[1] === 'announcement_click').map((entry) => entry[2])
  })

  await page.goto('/cs/guide/?__analytics_test=1')
  await page.getByRole('button', { name: 'Odmítnout' }).click()
  expect(await clickAnnouncement()).toEqual([])

  await page.getByRole('button', { name: 'Nastavení cookies' }).click()
  await page.getByRole('button', { name: 'Povolit vše' }).click()
  const events = await clickAnnouncement()
  expect(events).toHaveLength(1)
  expect(events[0]).toMatchObject({
    placement: 'announcement-bar',
    campaign: announcement.campaign,
    locale: 'cs',
    page_path: '/cs/guide/',
    page_referrer: '',
  })
  expect(JSON.stringify(events[0])).not.toContain('__analytics_test')
  expect(JSON.stringify(events[0])).not.toContain('utm_')
})
