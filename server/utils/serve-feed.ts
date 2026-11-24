import type { H3Event } from 'h3'
import { queryCollection } from '@nuxt/content/nitro'
import type { Collections } from '@nuxt/content'
import { buildAtomFeed, buildRssFeed, feedPath } from '#shared/feed'
import type { FeedFormat } from '#shared/feed'
import { siteConfig } from '#shared/site.config'
import { DEFAULT_LOCALE, getCollectionName, getLocaleLanguageTag } from '#shared/utils'
import type { SupportedLocale } from '#shared/utils'

type BlogCollection = Extract<keyof Collections, `blog_${SupportedLocale}`>

interface FeedPost {
  path: string
  title: string
  description: string
  date: string
  category?: string
}

const FEED_TITLES: Record<SupportedLocale, string> = {
  en: 'Writing',
  pt: 'Artigos',
}

/**
 * Serves the blog of one locale as an RSS 2.0 or Atom feed. A locale without posts falls back
 * to English, the same way the pages do.
 */
export async function serveFeed(event: H3Event, format: FeedFormat, locale: SupportedLocale) {
  const siteUrl = useRuntimeConfig(event).public.siteUrl as string

  const query = (target: SupportedLocale) =>
    queryCollection(event, getCollectionName('blog', target) as BlogCollection)
      .order('date', 'DESC')
      .all() as Promise<FeedPost[]>

  let posts = await query(locale)
  if (posts.length === 0 && locale !== DEFAULT_LOCALE) {
    posts = await query(DEFAULT_LOCALE)
  }

  const blogPath = locale === DEFAULT_LOCALE ? '/blog' : `/${locale}/blog`
  const meta = {
    title: `${siteConfig.name} — ${FEED_TITLES[locale]}`,
    description: siteConfig.description,
    siteUrl: new URL(blogPath, siteUrl).href,
    feedUrl: new URL(feedPath(format, locale, DEFAULT_LOCALE), siteUrl).href,
    language: getLocaleLanguageTag(locale),
    author: siteConfig.name,
  }

  const entries = posts.map((post) => ({
    title: post.title,
    description: post.description,
    url: new URL(post.path, siteUrl).href,
    date: post.date,
    categories: post.category ? [post.category] : [],
  }))

  const isRss = format === 'rss'
  setHeader(
    event,
    'content-type',
    isRss ? 'application/rss+xml; charset=utf-8' : 'application/atom+xml; charset=utf-8',
  )
  // Posts only change on deploy, so the CDN may serve the feed while it revalidates.
  setHeader(
    event,
    'cache-control',
    'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
  )

  return isRss ? buildRssFeed(meta, entries) : buildAtomFeed(meta, entries)
}
