import { describe, expect, it } from 'vitest'
import { buildAtomFeed, buildRssFeed, escapeXml, feedPath } from '#shared/feed'
import type { FeedEntry, FeedMeta } from '#shared/feed'

const meta: FeedMeta = {
  title: 'Gabriel Santos Cardoso — Writing',
  description: 'Software & <systems>',
  siteUrl: 'https://example.com/blog',
  feedUrl: 'https://example.com/feed.xml',
  language: 'en-GB',
  author: 'Gabriel Santos Cardoso',
}

const entries: FeedEntry[] = [
  {
    title: 'Rust — "first" impressions',
    description: 'Ownership & borrowing',
    url: 'https://example.com/blog/rust',
    date: '2026-11-12',
    categories: ['engineering', 'rust'],
  },
  {
    title: 'Crimson',
    description: 'Where is the neon green?',
    url: 'https://example.com/blog/crimson',
    date: '2026-11-17',
  },
]

describe('escapeXml', () => {
  it('escapes the five XML special characters', () => {
    expect(escapeXml(`<a href="x">Tom & 'Jerry'</a>`)).toBe(
      '&lt;a href=&quot;x&quot;&gt;Tom &amp; &apos;Jerry&apos;&lt;/a&gt;',
    )
  })
})

describe('buildRssFeed', () => {
  const xml = buildRssFeed(meta, entries)

  it('declares an RSS 2.0 channel with a self link', () => {
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true)
    expect(xml).toContain('<rss version="2.0"')
    expect(xml).toContain(
      '<atom:link href="https://example.com/feed.xml" rel="self" type="application/rss+xml"/>',
    )
    expect(xml).toContain('<language>en-GB</language>')
  })

  it('escapes titles and descriptions', () => {
    expect(xml).toContain('<description>Software &amp; &lt;systems&gt;</description>')
    expect(xml).toContain('<title>Rust — &quot;first&quot; impressions</title>')
  })

  it('dates every item at noon UTC so no timezone shifts the day', () => {
    expect(xml).toContain('<pubDate>Thu, 12 Nov 2026 12:00:00 GMT</pubDate>')
  })

  it('uses the newest post as the build date and lists categories', () => {
    expect(xml).toContain('<lastBuildDate>Tue, 17 Nov 2026 12:00:00 GMT</lastBuildDate>')
    expect(xml).toContain('<category>engineering</category>')
    expect(xml.match(/<item>/g)).toHaveLength(2)
  })
})

describe('buildAtomFeed', () => {
  const xml = buildAtomFeed(meta, entries)

  it('declares an Atom feed with author, id and self link', () => {
    expect(xml).toContain('<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en-GB">')
    expect(xml).toContain('<id>https://example.com/blog</id>')
    expect(xml).toContain('<author><name>Gabriel Santos Cardoso</name></author>')
    expect(xml).toContain(
      '<link href="https://example.com/feed.xml" rel="self" type="application/atom+xml"/>',
    )
  })

  it('writes ISO timestamps and one entry per post', () => {
    expect(xml).toContain('<updated>2026-11-17T12:00:00.000Z</updated>')
    expect(xml).toContain('<published>2026-11-12T12:00:00.000Z</published>')
    expect(xml.match(/<entry>/g)).toHaveLength(2)
    expect(xml).toContain('<category term="rust"/>')
  })

  it('still produces a valid document without entries', () => {
    const empty = buildAtomFeed(meta, [])
    expect(empty).toContain('<updated>1970-01-01T00:00:00.000Z</updated>')
    expect(empty).not.toContain('<entry>')
  })
})

describe('feedPath', () => {
  it('mirrors the prefix_except_default locale strategy', () => {
    expect(feedPath('rss', 'en')).toBe('/feed.xml')
    expect(feedPath('atom', 'en')).toBe('/atom.xml')
    expect(feedPath('rss', 'pt')).toBe('/pt/feed.xml')
    expect(feedPath('atom', 'pt')).toBe('/pt/atom.xml')
  })
})
