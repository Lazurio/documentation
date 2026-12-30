import { expect, test } from '@playwright/test'

for (const locale of ['en', 'cs']) {
  const cs = locale === 'cs'
  const path = `/${locale}/guide/glossary/`
  const label = cs ? 'Hledat ve slovníčku' : 'Find a term'
  const clear = cs ? 'Vymazat hledání' : 'Clear search'
  const advanced = cs ? 'Pokročilé pojmy' : 'Advanced terms'

  test(`glossary filters names in both groups and recovers from no results (${locale})`, async ({ page }) => {
    await page.goto(path)
    const search = page.getByRole('searchbox', { name: label })
    const terms = page.locator('.lz-glossary > p:visible')
    const total = await terms.count()
    const environments = await terms.locator('strong:first-child')
      .filter({ hasText: cs ? 'Prostředí' : 'Environment' }).count()
    const status = page.locator('main [role="status"]')
    await expect(search).toBeVisible()
    await search.fill(cs ? '  PROSTREDI  ' : '  ENVIRONMENT  ')
    await expect(terms).toHaveCount(environments)
    await expect(terms.getByText(cs ? 'Autonomní Prostředí' : 'Autonomous Environment', { exact: true })).toBeVisible()
    await expect(status).toHaveText(`${environments} ${cs ? 'z' : 'of'} ${total}`)
    await expect(page.getByRole('heading', { name: advanced })).toBeHidden()

    await search.fill('Lazurio Folder')
    await expect(terms).toHaveCount(1)
    await expect(terms.first()).toContainText('Folder (Lazurio Folder)')
    await search.fill('pull request')
    await expect(terms).toHaveCount(2)
    await expect(page.getByRole('heading', { name: advanced })).toBeVisible()

    await search.fill('not-a-term'.repeat(30))
    await expect(terms).toHaveCount(0)
    await expect(page.getByText(cs ? /Zkuste kratší název/ : /Try a shorter name/)).toBeVisible()
    await page.getByRole('button', { name: clear }).click()
    await expect(search).toBeFocused()
    await expect(terms).toHaveCount(total)
    await search.fill('Buddy')
    await search.press('Escape')
    await expect(search).toHaveValue('')
    await expect(terms).toHaveCount(total)
    await expect(page).toHaveURL(path)
  })

  test(`a contents link can reveal a filtered-out section (${locale})`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto(path)
    const search = page.getByRole('searchbox', { name: label })
    await search.fill('Buddy')
    const title = page.getByRole('heading', { name: advanced })
    await expect(title).toBeHidden()
    await page.getByRole('link', { name: advanced, exact: true }).click()
    await expect(search).toHaveValue('')
    await expect(title).toBeInViewport()
  })

  test(`Back and Forward reveal glossary sections hidden by a search (${locale})`, async ({ page }) => {
    const basic = cs ? 'Základní pojmy' : 'Basic terms'
    const basicTitle = page.getByRole('heading', { name: basic })
    const advancedTitle = page.getByRole('heading', { name: advanced })
    const search = page.getByRole('searchbox', { name: label })
    // Let each anchor jump finish before navigating to the next section.
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(path)
    await expect(search).toBeVisible()
    await page.goto(`${path}#${await advancedTitle.getAttribute('id')}`)
    await expect(advancedTitle).toBeInViewport()
    await page.goto(`${path}#${await basicTitle.getAttribute('id')}`)
    await expect(basicTitle).toBeInViewport()

    await search.fill('Buddy')
    await expect(advancedTitle).toBeHidden()
    await page.goBack()
    await expect(advancedTitle).toBeInViewport()
    await expect(search).toHaveValue('')

    await search.fill('Worktree')
    await expect(basicTitle).toBeHidden()
    await page.goForward()
    await expect(basicTitle).toBeInViewport()
    await expect(search).toHaveValue('')

    // A visible destination should keep the reader's current matches.
    await search.fill('Worktree')
    await page.goBack()
    await expect(page.locator('main h2:target')).toHaveText(advanced)
    await expect(search).toHaveValue('Worktree')
  })

  test(`the complete glossary is readable without scripts (${locale})`, async ({ browser }) => {
    const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 800 } })
    await page.goto(path)
    await expect(page.getByRole('searchbox', { name: label })).toHaveCount(0)
    await expect(page.getByRole('heading', { name: advanced })).toBeVisible()
    await expect(page.getByText('Buddy', { exact: true }).first()).toBeVisible()
    await expect(page.getByText('Worktree', { exact: true }).first()).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await page.close()
  })
}
