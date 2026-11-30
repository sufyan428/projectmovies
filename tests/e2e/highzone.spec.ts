import { test, expect, Page } from '@playwright/test'

async function assertAllImagesLoaded(page: Page, contextLabel: string) {
  // Eagerly trigger any lazy Next.js images and scroll smoothly through the page
  await page.evaluate(async () => {
    document.querySelectorAll('img').forEach((img) => {
      if (img.loading === 'lazy') img.loading = 'eager'
    })
    const step = Math.max(window.innerHeight * 0.85, 600)
    for (let y = 0; y <= document.body.scrollHeight + step; y += step) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 90))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(350)

  const report = await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll('img'))
    imgs.forEach((img) => {
      if (img.loading === 'lazy') img.loading = 'eager'
    })
    await Promise.all(
      imgs.map((img) => {
        if (img.complete && img.naturalWidth > 0) return Promise.resolve()
        return new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true })
          img.addEventListener('error', resolve, { once: true })
          setTimeout(resolve, 10000)
        })
      })
    )
    return imgs.map((img) => ({
      src: img.currentSrc || img.src,
      alt: img.alt,
      ok: img.naturalWidth > 0,
      width: img.naturalWidth,
    }))
  })

  expect(report.length, `${contextLabel}: expected at least 1 image`).toBeGreaterThan(0)
  const broken = report.filter((r) => !r.ok)
  expect(
    broken,
    `${contextLabel}: broken images found: ${JSON.stringify(broken)}`
  ).toEqual([])
}

test.describe('HighZone Full-Site Behavioral & Cinema UI E2E Verification', () => {
  test('verifies every page, every image, 35mm cinema UI controls, zero AI leftovers, and every interactive button', async ({
    page,
  }) => {
    test.setTimeout(150_000)
    const pageErrors: string[] = []
    const consoleErrors: string[] = []
    page.on('pageerror', (err) => pageErrors.push(err.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })

    // -----------------------------------------------------------------------
    // 1. HOMEPAGE: 35mm Welcome Curtain -> Hero reels -> Trailer modal -> Newsletter
    // -----------------------------------------------------------------------
    await page.goto('/')
    await expect(page).toHaveTitle(/HighZone/i)
    // Wait for the 1.15s 35mm countdown welcome curtain to part smoothly
    await expect(page.getByText('Skip Intro')).toBeHidden({ timeout: 5000 })
    await expect(page.getByText('Ask Cinephile AI')).toHaveCount(0)
    await expect(page.getByText('AI SEMANTIC DISCOVERY')).toHaveCount(0)
    await assertAllImagesLoaded(page, 'Homepage')

    // Hero slide navigation (Reset to 01 -> Next -> Prev -> Direct Reel 03)
    await page.getByRole('button', { name: /Show slide 1:/i }).click()
    await expect(page.getByText(/REEL 01 OF/i)).toBeVisible()
    await page.waitForTimeout(700)
    const initialHeading = (await page.locator('h1').first().textContent()) || ''
    await page.getByRole('button', { name: 'Next featured film' }).click()
    await expect(page.getByText(/REEL 02 OF/i)).toBeVisible()
    await expect(page.locator('h1').first()).not.toHaveText(initialHeading)

    await page.getByRole('button', { name: 'Previous featured film' }).click()
    await expect(page.getByText(/REEL 01 OF/i)).toBeVisible()

    await page.getByRole('button', { name: /Show slide 3:/i }).click()
    await expect(page.getByText(/REEL 03 OF/i)).toBeVisible()

    // Hero Trailer modal open + close
    await page.getByRole('button', { name: /Watch Trailer/i }).click()
    const modal = page.getByRole('dialog')
    await expect(modal).toBeVisible()
    await expect(modal.locator('iframe')).toBeVisible()
    await page.getByRole('button', { name: 'Close video modal' }).click()
    await expect(modal).toHaveCount(0)

    // Newsletter real Supabase subscription
    const testEmail = `e2e.verify.${Date.now()}@highzone.test`
    await page.locator('#newsletter-email').fill(testEmail)
    await page.getByRole('button', { name: 'Subscribe' }).click()
    await expect(page.getByRole('status')).toContainText(/Confirmed|already/i, { timeout: 8000 })

    // -----------------------------------------------------------------------
    // 2. TOP FILMS: Gallery <-> Projection Index Toggle + Search + Genre + Dossier
    // -----------------------------------------------------------------------
    await page.goto('/top-movies')
    await assertAllImagesLoaded(page, 'Top Films')

    // Switch to Projection Index view and back to Gallery
    await page.getByRole('button', { name: 'Index' }).click()
    await expect(page.getByText(/ARCHIVE PRINT/i)).toBeVisible()
    await page.getByRole('button', { name: 'Gallery' }).click()

    // Search filter
    const topSearch = page.getByLabel('Search top films')
    await topSearch.fill('Oppenheimer')
    await expect(page.getByRole('heading', { name: 'Oppenheimer' }).first()).toBeVisible()
    await topSearch.fill('')

    // Click into first Top Film dossier
    await page.locator('main a[href^="/top-movies/"]').first().click()
    await page.waitForURL(/\/top-movies\/.+/)
    await expect(page.locator('h1').first()).toBeVisible()
    await assertAllImagesLoaded(page, 'Top Movie Detail')

    // Detail trailer modal
    await page.getByRole('button', { name: /Watch Official Trailer/i }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.getByRole('button', { name: 'Close video modal' }).click()

    // -----------------------------------------------------------------------
    // 3. HIDDEN GEMS (UNDERGROUND VAULT) & DETAIL
    // -----------------------------------------------------------------------
    await page.goto('/underrated-movies')
    await assertAllImagesLoaded(page, 'Hidden Gems')

    await page.getByLabel('Search hidden gems').fill('Arrival')
    await expect(page.getByRole('heading', { name: 'Arrival' }).first()).toBeVisible()
    await page.locator('main a[href^="/underrated-movies/"]').first().click()
    await page.waitForURL(/\/underrated-movies\/.+/)
    await expect(page.locator('h1').first()).toContainText('Arrival')
    await assertAllImagesLoaded(page, 'Hidden Gem Detail')

    // -----------------------------------------------------------------------
    // 4. VIDEO EDITS (CUTTING ROOM) & SCREENING MODAL + DETAIL
    // -----------------------------------------------------------------------
    await page.goto('/edits')
    await assertAllImagesLoaded(page, 'Edits')
    await page.getByRole('button', { name: /Screen Now/i }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.getByRole('button', { name: 'Close video modal' }).click()

    await page.locator('main a[href^="/edits/"]').first().click()
    await page.waitForURL(/\/edits\/.+/)
    await expect(page.locator('h1').first()).toBeVisible()

    // -----------------------------------------------------------------------
    // 5. DEBATES (SPLIT-SCREEN VERSUS ARENA): Switcher + Live Vote + Live Comment
    // -----------------------------------------------------------------------
    await page.goto('/debates')
    await assertAllImagesLoaded(page, 'Debates')

    const firstTopic = await page.locator('h2').first().textContent()
    await page.getByRole('button', { name: /MATCHUP 02/i }).click()
    const secondTopic = await page.locator('h2').first().textContent()
    expect(secondTopic).not.toBe(firstTopic)

    await page.getByRole('button', { name: /^Vote /i }).first().click()
    await expect(page.getByRole('button', { name: /^Voted for /i })).toBeVisible()

    const uniqueComment = `E2E cinematic craft verification ${Date.now()}`
    await page.locator('#debate-author').fill('E2E Critic')
    await page.locator('#debate-comment').fill(uniqueComment)
    await page.getByRole('button', { name: /Post Argument/i }).click()
    await expect(page.getByText(uniqueComment)).toBeVisible({ timeout: 8000 })

    // -----------------------------------------------------------------------
    // 6. REVIEWS (CRITIC TICKET STUBS): Verdict Filters
    // -----------------------------------------------------------------------
    await page.goto('/reviews')
    await assertAllImagesLoaded(page, 'Reviews')
    await page.getByRole('button', { name: 'Flawed' }).click()
    await page.getByRole('button', { name: 'Recommended' }).click()
    await page.getByRole('button', { name: 'All Verdicts' }).click()

    // -----------------------------------------------------------------------
    // 7. AUTEUR JOURNEYS (DARKROOM PORTRAITS) & TIMELINE DETAIL
    // -----------------------------------------------------------------------
    await page.goto('/journeys')
    await assertAllImagesLoaded(page, 'Journeys')
    await page.getByRole('button', { name: 'Actresses' }).click()
    await page.getByRole('button', { name: 'Directors' }).click()
    await page.locator('main a[href^="/journeys/"]').first().click()
    await page.waitForURL(/\/journeys\/.+/)
    await expect(page.locator('h1').first()).toBeVisible()
    await assertAllImagesLoaded(page, 'Journey Detail')

    // -----------------------------------------------------------------------
    // 8. CINEMA JOURNAL (SILVER-HALIDE PRINT BROADSHEET) & ESSAY DETAIL
    // -----------------------------------------------------------------------
    await page.goto('/blog')
    await assertAllImagesLoaded(page, 'Journal')
    await page.locator('main a[href^="/blog/"]').first().click()
    await page.waitForURL(/\/blog\/.+/)
    await expect(page.locator('h1').first()).toBeVisible()
    await assertAllImagesLoaded(page, 'Journal Detail')

    // -----------------------------------------------------------------------
    // 9. SUBMIT DESK: Live Print Preview + Real API Submission
    // -----------------------------------------------------------------------
    await page.goto('/submit')
    const testReviewTitle = `E2E Verification Screening ${Date.now()}`
    await page.locator('#submit-title').fill(testReviewTitle)
    // Verify live print preview card reflects typed title instantly
    await expect(page.getByRole('heading', { name: testReviewTitle })).toBeVisible()
    await page.locator('#submit-author').fill('E2E Verifier')
    await page
      .locator('#submit-body')
      .fill('Automated behavioral verification review testing live submission.')
    await page.getByRole('button', { name: /Submit Contribution/i }).click()
    await expect(page.getByRole('status')).toContainText(/published|recorded/i, { timeout: 8000 })

    // -----------------------------------------------------------------------
    // 10. AUTH (VIP SCREENING PASS): Sign In / Sign Up Toggle
    // -----------------------------------------------------------------------
    await page.goto('/auth')
    await expect(page.getByRole('heading', { name: 'Welcome Back' })).toBeVisible()
    await page.getByRole('button', { name: 'Sign Up' }).click()
    await expect(page.getByRole('heading', { name: 'Issue Screening Pass' })).toBeVisible()
    await expect(page.locator('#auth-name')).toBeVisible()

    expect(pageErrors, `Uncaught page errors: ${pageErrors.join(' | ')}`).toEqual([])
    expect(consoleErrors, `Console errors: ${consoleErrors.join(' | ')}`).toEqual([])
  })
})
