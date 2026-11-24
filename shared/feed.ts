/**
 * RSS 2.0 and Atom 1.0 serialisers for the blog. Pure functions over plain data, so the server
 * routes only have to query content and the formats can be tested without a running Nuxt.
 */

export interface FeedEntry {
  title: string
  description: string
  /** Absolute URL of the post. */
  url: string
  /** `YYYY-MM-DD`. */
  date: string
  categories?: string[]
}

export interface FeedMeta {
  title: string
  description: string
  /** Absolute URL of the blog index the feed describes. */
  siteUrl: string
  /** Absolute URL the feed itself is served from. */
  feedUrl: string
  /** BCP 47 tag, e.g. `en-GB`. */
  language: string
  author: string
}

const XML_ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
}

export function escapeXml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => XML_ESCAPES[character] ?? character)
}

/** Posts are dated, not timed: publish them at noon UTC so no timezone moves them a day. */
function toDate(date: string): Date {
  return new Date(`${date}T12:00:00Z`)
}

function newestDate(entries: FeedEntry[]): Date {
  const newest = entries.reduce<string | null>(
    (latest, entry) => (!latest || entry.date > latest ? entry.date : latest),
    null,
  )
  return newest ? toDate(newest) : new Date(0)
}

export function buildRssFeed(meta: FeedMeta, entries: FeedEntry[]): string {
  const items = entries
    .map((entry) => {
      const categories = (entry.categories ?? [])
        .map((category) => `      <category>${escapeXml(category)}</category>`)
        .join('\n')

      return [
        '    <item>',
        `      <title>${escapeXml(entry.title)}</title>`,
        `      <link>${escapeXml(entry.url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(entry.url)}</guid>`,
        `      <description>${escapeXml(entry.description)}</description>`,
        `      <pubDate>${toDate(entry.date).toUTCString()}</pubDate>`,
        categories,
        '    </item>',
      ]
        .filter(Boolean)
        .join('\n')
    })
    .join('\n')

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(meta.title)}</title>`,
    `    <link>${escapeXml(meta.siteUrl)}</link>`,
    `    <description>${escapeXml(meta.description)}</description>`,
    `    <language>${escapeXml(meta.language)}</language>`,
    `    <lastBuildDate>${newestDate(entries).toUTCString()}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(meta.feedUrl)}" rel="self" type="application/rss+xml"/>`,
    items,
    '  </channel>',
    '</rss>',
    '',
  ]
    .filter(Boolean)
    .join('\n')
}

export function buildAtomFeed(meta: FeedMeta, entries: FeedEntry[]): string {
  const items = entries
    .map((entry) => {
      const categories = (entry.categories ?? [])
        .map((category) => `    <category term="${escapeXml(category)}"/>`)
        .join('\n')
      const published = toDate(entry.date).toISOString()

      return [
        '  <entry>',
        `    <title>${escapeXml(entry.title)}</title>`,
        `    <link href="${escapeXml(entry.url)}"/>`,
        `    <id>${escapeXml(entry.url)}</id>`,
        `    <published>${published}</published>`,
        `    <updated>${published}</updated>`,
        `    <summary>${escapeXml(entry.description)}</summary>`,
        categories,
        '  </entry>',
      ]
        .filter(Boolean)
        .join('\n')
    })
    .join('\n')

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${escapeXml(meta.language)}">`,
    `  <title>${escapeXml(meta.title)}</title>`,
    `  <subtitle>${escapeXml(meta.description)}</subtitle>`,
    `  <link href="${escapeXml(meta.siteUrl)}"/>`,
    `  <link href="${escapeXml(meta.feedUrl)}" rel="self" type="application/atom+xml"/>`,
    `  <id>${escapeXml(meta.siteUrl)}</id>`,
    `  <updated>${newestDate(entries).toISOString()}</updated>`,
    `  <author><name>${escapeXml(meta.author)}</name></author>`,
    items,
    '</feed>',
    '',
  ]
    .filter(Boolean)
    .join('\n')
}

export type FeedFormat = 'rss' | 'atom'

/** Public path of a feed, mirroring the i18n `prefix_except_default` strategy. */
export function feedPath(format: FeedFormat, locale: string, defaultLocale = 'en'): string {
  const file = format === 'rss' ? 'feed.xml' : 'atom.xml'
  return locale === defaultLocale ? `/${file}` : `/${locale}/${file}`
}
