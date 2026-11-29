import { test, expect, Page } from '@playwright/test'

async function assertAllImagesLoaded(page: Page, contextLabel: string) {
  // Scroll through the page so Next.js lazy-loaded images actually trigger and decode
  await page.evaluate(async () => {
    const step = Math.max(window.innerHeight * 0.8, 500)
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 120))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(500)

  const report = await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll('img'))
    await Promise.all(
      imgs.map((img) => {
        if (img.complete && img.naturalWidth > 0) return Promise.resolve()
        return new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true })
          img.addEventListener('error', resolve, { once: true })
          setTimeout(resolve, 8000)
        })
      })
    )
    return imgs.map((img) => ({
      src: img.currentSrc || img.src,
      alt: img.alt,
      ok: img.complete && img.naturalWidth > 0,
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

test.describe('HighZone Full-Site Behavioral & Visual E2E Verification', () => {
  test('verifies every page, every image, zero AI leftovers, and every interactive button', async ({
    page,
  }) => {
    const pageErrors: string[] = []
    page.on('pageerror', (err) => pageErrors.push(err.message))

    // -----------------------------------------------------------------------
    // 1. HOMEPAGE: Hero controls, trailer modal, dossier link, newsletter, zero AI
    // -----------------------------------------------------------------------
    await page.goto('/')
    await expect(page).toHaveTitle(/HighZone/i)
    await expect(page.getByTestId('hero-carousel')).toBeVisible()
    await expect(page.getByText('Ask Cinephile AI')).toHaveCount(0)
    await expect(page.getByText('AI SEMANTIC DISCOVERY')).toHaveCount(0)
    await assertAllImagesLoaded(page, 'Homepage')

    // Hero slide navigation (Next, Prev, Direct Dot 03)
    const initialTitle = await page.getByTestId('hero-title').textContent()
    await page.getByTestId('btn-hero-next').click()
    await expect(page.getByTestId('hero-slide-counter')).toContainText('02 /')
    const secondTitle = await page.getByTestId('hero-title').textContent()
    expect(secondTitle).not.toBe(initialTitle)

    await page.getByTestId('btn-hero-prev').click()
    await expect(page.getByTestId('hero-slide-counter')).toContainText('01 /')

    await page.getByTestId('hero-dot-2').click()
    await expect(page.getByTestId('hero-slide-counter')).toContainText('03 /')

    // Hero Trailer modal open + close
    await page.getByTestId('btn-hero-trailer').click()
    await expect(page.getByTestId('video-modal')).toBeVisible()
    await expect(page.locator('[data-testid="video-modal"] iframe')).toBeVisible()
    await page.getByTestId('btn-close-video-modal').click()
    await expect(page.getByTestId('video-modal')).toHaveCount(0)

    // Newsletter real Supabase subscription
    const testEmail = `e2e.verify.${Date.now()}@highzone.test`
    await page.getByTestId('newsletter-email-input').fill(testEmail)
    await page.getByTestId('newsletter-submit-btn').click()
    await expect(page.getByTestId('newsletter-confirmation')).toBeVisible()

    // -----------------------------------------------------------------------
    // 2. TOP FILMS & FILM DOSSIER DETAIL
    // -----------------------------------------------------------------------
    await page.goto('/top-movies')
    await expect(page.getByTestId('top-movies-grid')).toBeVisible()
    await assertAllImagesLoaded(page, 'Top Films')

    // Search filter
    await page.getByTestId('search-top-movies').fill('Oppenheimer')
    await expect(page.getByTestId('top-movie-card-0')).toContainText('Oppenheimer')
    await page.getByTestId('search-top-movies').fill('')

    // Genre filter
    await page.getByTestId('filter-genre-sci-fi').click()
    await expect(page.getByTestId('top-movie-card-0')).toBeVisible()
    await page.getByTestId('filter-genre-all').click()

    // Click into film dossier detail page
    await page.getByTestId('top-movie-card-0').click()
    await page.waitForURL(/\/top-movies\/.+/)
    await expect(page.getByTestId('movie-detail-title')).toBeVisible()
    await assertAllImagesLoaded(page, 'Top Movie Detail')

    // Detail trailer modal
    await page.getByTestId('btn-detail-trailer').click()
    await expect(page.getByTestId('video-modal')).toBeVisible()
    await page.getByTestId('btn-close-video-modal').click()

    // -----------------------------------------------------------------------
    // 3. HIDDEN GEMS (UNDERRATED) & DETAIL
    // -----------------------------------------------------------------------
    await page.goto('/underrated-movies')
    await expect(page.getByTestId('underrated-card-0')).toBeVisible()
    await assertAllImagesLoaded(page, 'Hidden Gems')

    await page.getByTestId('search-underrated').fill('Arrival')
    await expect(page.getByTestId('underrated-card-0')).toContainText('Arrival')
    await page.getByTestId('underrated-card-0').click()
    await page.waitForURL(/\/underrated-movies\/.+/)
    await expect(page.getByTestId('movie-detail-title')).toContainText('Arrival')
    await assertAllImagesLoaded(page, 'Hidden Gem Detail')

    // -----------------------------------------------------------------------
    // 4. VIDEO EDITS & SCREENING ROOM MODAL
    // -----------------------------------------------------------------------
    await page.goto('/edits')
    await expect(page.getByTestId('edit-card-0')).toBeVisible()
    await assertAllImagesLoaded(page, 'Edits')

    await page.getByTestId('search-edits').fill('Dune')
    await expect(page.getByTestId('edit-card-0')).toContainText('Dune')
    await page.getByTestId('edit-card-0').click()
    await expect(page.getByTestId('video-modal')).toBeVisible()
    await page.getByTestId('btn-close-video-modal').click()

    // -----------------------------------------------------------------------
    // 5. DEBATE ARENA: Switcher + Live Vote + Live Comment
    // -----------------------------------------------------------------------
    await page.goto('/debates')
    await expect(page.getByTestId('active-debate-topic')).toBeVisible()
    await assertAllImagesLoaded(page, 'Debates')

    const firstTopic = await page.getByTestId('active-debate-topic').textContent()
    await page.getByTestId('debate-tab-1').click()
    const secondTopic = await page.getByTestId('active-debate-topic').textContent()
    expect(secondTopic).not.toBe(firstTopic)

    const beforeVotesText = (await page.getByTestId('debate-votes-1').textContent()) || '0'
    const beforeVotes = parseInt(beforeVotesText, 10)
    await page.getByTestId('btn-vote-movie1').click()
    await expect(page.getByTestId('btn-vote-movie1')).toContainText('Voted')
    await expect(page.getByTestId('debate-votes-1')).toContainText(`${beforeVotes + 1} votes`)

    const uniqueComment = `E2E cinematic craft verification ${Date.now()}`
    await page.getByTestId('debate-author-input').fill('E2E Critic')
    await page.getByTestId('debate-comment-input').fill(uniqueComment)
    await page.getByTestId('btn-post-comment').click()
    await expect(page.getByTestId('debate-comments-list')).toContainText(uniqueComment)

    // -----------------------------------------------------------------------
    // 6. REVIEWS: Verdict filters + Search
    // -----------------------------------------------------------------------
    await page.goto('/reviews')
    await assertAllImagesLoaded(page, 'Reviews')
    await page.getByTestId('review-filter-bad').click()
    await expect(page.getByText('Flawed').first()).toBeVisible()
    await page.getByTestId('review-filter-good').click()
    await expect(page.getByText('Recommended').first()).toBeVisible()
    await page.getByTestId('review-filter-all').click()

    // -----------------------------------------------------------------------
    // 7. AUTEUR JOURNEYS: Category filters + Timeline Detail
    // -----------------------------------------------------------------------
    await page.goto('/journeys')
    await assertAllImagesLoaded(page, 'Journeys')
    await page.getByTestId('journey-filter-actress').click()
    await expect(page.getByTestId('journey-card-0')).toBeVisible()
    await page.getByTestId('journey-filter-director').click()
    await page.getByTestId('journey-card-0').click()
    await page.waitForURL(/\/journeys\/.+/)
    await expect(page.getByTestId('journey-detail-name')).toBeVisible()
    await assertAllImagesLoaded(page, 'Journey Detail')

    // -----------------------------------------------------------------------
    // 8. EDITORIAL JOURNAL (BLOG) & ARTICLE DETAIL
    // -----------------------------------------------------------------------
    await page.goto('/blog')
    await assertAllImagesLoaded(page, 'Journal')
    await page.getByTestId('blog-card-0').click()
    await page.waitForURL(/\/blog\/.+/)
    await expect(page.getByTestId('blog-detail-title')).toBeVisible()
    await assertAllImagesLoaded(page, 'Journal Detail')

    // -----------------------------------------------------------------------
    // 9. SUBMIT FORM: Category switchers + Real API submission
    // -----------------------------------------------------------------------
    await page.goto('/submit')
    await page.getByTestId('submit-type-review').click()
    const testReviewTitle = `E2E Test Film ${Date.now()}`
    await page.getByTestId('submit-title-input').fill(testReviewTitle)
    await page
      .getByTestId('submit-description-input')
      .fill('Automated behavioral verification review testing live submission.')
    await page.getByTestId('submit-author-input').fill('E2E Verifier')
    await page.getByTestId('btn-submit-form').click()
    await expect(page.getByTestId('submit-success')).toBeVisible()

    // -----------------------------------------------------------------------
    // 10. AUTH PAGE: Sign In / Sign Up toggle
    // -----------------------------------------------------------------------
    await page.goto('/auth')
    await expect(page.getByTestId('auth-heading')).toContainText('Sign In')
    await page.getByTestId('btn-auth-toggle').click()
    await expect(page.getByTestId('auth-heading')).toContainText('Join HighZone')
    await expect(page.getByTestId('auth-fullname-input')).toBeVisible()

    expect(pageErrors, `Uncaught page errors: ${pageErrors.join(' | ')}`).toEqual([])
  })
})
