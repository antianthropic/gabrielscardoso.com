import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@nuxt/test-utils/playwright'
import { PDFDocument } from 'pdf-lib'

const pages = [
  '/',
  '/about',
  '/projects',
  '/projects/ativos-de-sustentabilidade-caixa',
  '/blog',
  '/blog/rust-first-impressions',
  '/lab',
  '/contact',
  '/cv',
  '/cover-letter',
]

for (const path of pages) {
  test(`english page ${path} loads and is accessible`, async ({ page, goto }) => {
    await goto(path, { waitUntil: 'hydration' })
    await expect(page.locator('h1').first()).toBeVisible()

    // Sections fade in from opacity 0 (motion-v). Auditing mid-fade measures a frame nobody reads
    // and reports its contrast as a failure, so wait until everything on screen has come to rest.
    await page.waitForFunction(() =>
      Array.from(document.querySelectorAll<HTMLElement>('[style*="opacity"]'))
        .filter((element) => {
          const rect = element.getBoundingClientRect()
          return rect.bottom > 0 && rect.top < window.innerHeight
        })
        .every((element) => getComputedStyle(element).opacity === '1'),
    )

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze()

    const seriousViolations = accessibilityScanResults.violations.filter(
      (v) => v.impact === 'serious' || v.impact === 'critical',
    )
    expect(seriousViolations).toEqual([])
  })
}

for (const path of pages) {
  test(`portuguese page /pt${path === '/' ? '' : path} loads`, async ({ page, goto }) => {
    const ptPath = path === '/' ? '/pt' : `/pt${path}`
    await goto(ptPath, { waitUntil: 'hydration' })
    await expect(page.locator('h1').first()).toBeVisible()
  })
}

test('contact API rejects invalid payload', async ({ request }) => {
  const response = await request.post('/api/contact', {
    data: { name: 'A', email: 'bad', subject: 'Hi', message: 'Short' },
  })
  expect(response.status()).toBe(400)
})

test('sitemap is available', async ({ request }) => {
  const response = await request.get('/sitemap.xml')
  expect(response.status()).toBe(200)
  const body = await response.text()
  expect(body).toMatch(/sitemapindex|urlset/)
})

test('robots.txt is available', async ({ request }) => {
  const response = await request.get('/robots.txt')
  expect(response.status()).toBe(200)
})

test('contact form renders', async ({ page, goto }) => {
  await goto('/contact', { waitUntil: 'hydration' })
  await expect(page.getByRole('button', { name: /send message/i })).toBeVisible()
})

test('cv page renders the document and downloads its markdown source', async ({ page, goto }) => {
  await goto('/cv', { waitUntil: 'hydration' })

  await expect(
    page.getByRole('heading', { level: 2, name: 'Experience', exact: true }),
  ).toBeVisible()

  const markdown = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Markdown', exact: true }).click()
  expect((await markdown).suggestedFilename()).toBe('gabriel-santos-cardoso-cv.md')

  // The PDF is a real file on the server, not a print dialog. Clicking it would navigate to the
  // document; the page-count assertion below is what proves the file itself is right.
  await expect(page.getByRole('link', { name: 'PDF', exact: true })).toHaveAttribute(
    'href',
    '/cv.pdf',
  )
})

test('cover letter page renders and links to its server-typeset pdf', async ({ page, goto }) => {
  await goto('/cover-letter', { waitUntil: 'hydration' })

  await expect(page.getByText(/dear hiring manager/i)).toBeVisible()

  const markdown = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Markdown', exact: true }).click()
  expect((await markdown).suggestedFilename()).toBe('gabriel-santos-cardoso-cover-letter.md')

  await expect(page.getByRole('link', { name: 'PDF', exact: true })).toHaveAttribute(
    'href',
    '/cover-letter.pdf',
  )
})

for (const path of ['/cv.pdf', '/pt/cv.pdf']) {
  test(`${path} is served as a typeset pdf of at most two pages`, async ({ request }) => {
    const response = await request.get(path)

    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toBe('application/pdf')

    const pdf = await PDFDocument.load(await response.body())

    // The whole point of typesetting this ourselves: a CV that does not sprawl over five pages.
    expect(pdf.getPageCount()).toBeLessThanOrEqual(2)
    expect(pdf.getAuthor()).toBe('Gabriel Santos Cardoso')
  })
}

for (const path of ['/cover-letter.pdf', '/pt/cover-letter.pdf']) {
  test(`${path} is served as a one-page typeset pdf`, async ({ request }) => {
    const response = await request.get(path)

    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toBe('application/pdf')

    const pdf = await PDFDocument.load(await response.body())

    expect(pdf.getPageCount()).toBe(1)
    expect(pdf.getAuthor()).toBe('Gabriel Santos Cardoso')
  })
}

test('home leads with the statement, selected work and writing', async ({ page, goto }) => {
  await goto('/', { waitUntil: 'hydration' })

  await expect(page.locator('h1')).toContainText(/backend systems, blockchain infrastructure/i)
  await expect(page.getByText('21st Century Schizoid Dev')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Engineering in practice.' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Notes from the chaos.' })).toBeVisible()
})

test('primary navigation exposes the main sections and keeps the current one marked', async ({
  page,
  goto,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await goto('/blog/rust-first-impressions', { waitUntil: 'hydration' })

  const nav = page.getByRole('navigation', { name: 'Primary navigation' })
  for (const label of ['About', 'Work', 'Writing', 'Résumé']) {
    await expect(nav.getByRole('link', { name: label, exact: true })).toBeVisible()
  }
  // A detail page keeps its section marked as current.
  await expect(nav.getByRole('link', { name: 'Writing', exact: true })).toHaveAttribute(
    'aria-current',
    'page',
  )
})

/**
 * The lab, `/now` and `/uses` are linked only once they have content. The expectation is read from
 * what the server actually serves, so publishing (or emptying) a section never breaks the test.
 */
test('navigation links optional sections only when they have content', async ({
  page,
  goto,
  request,
}) => {
  const labIndex = await (await request.get('/lab')).text()
  const labHasEntries = /href="\/lab\/[^"]+"/.test(labIndex)
  const nowExists = (await request.get('/now')).ok()
  const usesExists = (await request.get('/uses')).ok()

  await page.setViewportSize({ width: 1280, height: 800 })
  await goto('/', { waitUntil: 'hydration' })

  const nav = page.getByRole('navigation', { name: 'Primary navigation' })
  const footer = page.locator('footer')

  await expect(nav.getByRole('link', { name: 'Lab', exact: true })).toHaveCount(
    labHasEntries ? 1 : 0,
  )
  await expect(footer.getByRole('link', { name: 'Lab', exact: true })).toHaveCount(
    labHasEntries ? 1 : 0,
  )
  await expect(footer.getByRole('link', { name: 'Now', exact: true })).toHaveCount(
    nowExists ? 1 : 0,
  )
  await expect(footer.getByRole('link', { name: 'Uses', exact: true })).toHaveCount(
    usesExists ? 1 : 0,
  )
})

test('writing can be filtered by category through the query string', async ({ page, goto }) => {
  await goto('/blog?category=engineering', { waitUntil: 'hydration' })

  await expect(page.getByRole('heading', { level: 2, name: /Rust/ })).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Crimson' })).toHaveCount(0)
})

test('articles show reading time and a table of contents', async ({ page, goto }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await goto('/blog/rust-first-impressions', { waitUntil: 'hydration' })

  await expect(page.getByText(/\d+ min read/).first()).toBeVisible()
  await expect(page.getByRole('heading', { name: 'More writing' })).toBeVisible()
  await expect(page.getByRole('link', { name: /Cargo: hang on/ }).first()).toBeVisible()
})

test('/resume redirects to the curriculum vitae', async ({ request }) => {
  const response = await request.get('/resume', { maxRedirects: 0 })
  expect(response.status()).toBe(301)
  expect(response.headers()['location']).toBe('/cv')
})

for (const [path, type, root] of [
  ['/feed.xml', 'application/rss+xml', '<rss version="2.0"'],
  ['/atom.xml', 'application/atom+xml', '<feed xmlns="http://www.w3.org/2005/Atom"'],
  ['/pt/feed.xml', 'application/rss+xml', '<rss version="2.0"'],
  ['/pt/atom.xml', 'application/atom+xml', '<feed xmlns="http://www.w3.org/2005/Atom"'],
] as const) {
  test(`${path} serves the blog as a feed`, async ({ request }) => {
    const response = await request.get(path)
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain(type)

    const body = await response.text()
    expect(body).toContain(root)
    expect(body).toContain('/blog/rust-first-impressions')
  })
}

test('pages advertise the feeds for autodiscovery', async ({ page, goto }) => {
  await goto('/', { waitUntil: 'hydration' })
  await expect(page.locator('link[rel="alternate"][type="application/rss+xml"]')).toHaveAttribute(
    'href',
    '/feed.xml',
  )
})

/**
 * Every internal link must point at a page in the site's inventory — the sitemap, built from page
 * files and content — or at a file route that answers. Checking against the sitemap instead of
 * fetching every page keeps the test inside the production rate limit (nuxt-security allows 150
 * requests per IP every five minutes), which a page-by-page crawl would exhaust.
 */
test('internal links on the main pages all resolve', async ({ page, goto, request }) => {
  const inventory = new Set<string>()
  const index = await (await request.get('/sitemap_index.xml')).text()
  for (const [, sitemapUrl] of index.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const sitemap = await (await request.get(new URL(sitemapUrl!).pathname)).text()
    for (const [, loc] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      inventory.add(new URL(loc!).pathname)
    }
  }
  expect(inventory.size).toBeGreaterThan(10)

  const links = new Set<string>()
  for (const path of ['/', '/about', '/projects', '/blog', '/pt', '/pt/blog']) {
    await goto(path, { waitUntil: 'hydration' })
    const hrefs = await page.$$eval('a[href^="/"]', (anchors) =>
      anchors.map((anchor) => anchor.getAttribute('href') ?? ''),
    )
    for (const href of hrefs) {
      const target = href.split(/[?#]/)[0]
      if (target && !target.startsWith('/_')) links.add(target)
    }
  }

  const broken: string[] = []
  for (const link of links) {
    if (inventory.has(link)) continue
    // Not a page in the sitemap: feeds, PDFs, redirects. Those few are fetched for real.
    const response = await request.get(link)
    if (response.status() >= 400) broken.push(`${link} → ${response.status()}`)
  }

  expect(broken).toEqual([])
})

test('404 page renders custom error', async ({ page, goto }) => {
  await goto('/this-page-does-not-exist', { waitUntil: 'hydration' })
  await expect(page.locator('body')).toContainText(/not found|Page not found/i)
})
