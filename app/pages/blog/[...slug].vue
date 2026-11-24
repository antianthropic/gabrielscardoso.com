<script setup lang="ts">
import { siteConfig } from '#shared/site.config'
import { feedPath } from '#shared/feed'
import { readingTimeMinutes } from '#shared/reading-time'
import { DEFAULT_LOCALE, formatDate, getLocaleLanguageTag } from '#shared/utils'
import type { SupportedLocale } from '#shared/utils'

const route = useRoute()
const { locale, t } = useI18n()
const localePath = useLocalePath()

const slug = computed(() => route.path)

const { data: post } = await useAsyncData(
  `blog-post-${slug.value}`,
  () => queryLocalePage<BlogPost, 'blog'>('blog', slug.value),
  { watch: [locale, slug] },
)

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found' })
}

/**
 * Up to two other posts: same category first, then the most recent ones, so every article
 * ends with somewhere to go next.
 */
const { data: related } = await useAsyncData(
  `blog-related-${slug.value}`,
  async () => {
    const items = await queryLocaleCollection('blog', (collection) =>
      queryCollection(collection).order('date', 'DESC').all(),
    )
    const others = items.filter((item) => item.path !== post.value?.path)
    const sameCategory = others.filter(
      (item) => post.value?.category && item.category === post.value.category,
    )
    const rest = others.filter((item) => !sameCategory.includes(item))

    return [...sameCategory, ...rest].slice(0, 2).map((item) => ({
      path: item.path,
      title: item.title,
      description: item.description,
      date: item.date,
      category: item.category,
      readingTime: readingTimeMinutes(item.body),
    }))
  },
  { watch: [locale, slug] },
)

const readingTime = computed(() => readingTimeMinutes(post.value?.body))
const publishedOn = computed(() =>
  post.value ? formatDate(post.value.date, locale.value as SupportedLocale) : '',
)
const rssPath = computed(() => feedPath('rss', locale.value, DEFAULT_LOCALE))
const atomPath = computed(() => feedPath('atom', locale.value, DEFAULT_LOCALE))

// Posts are dated, not timed: noon UTC keeps the same calendar day in every timezone.
const publishedIso = new Date(`${post.value.date}T12:00:00Z`).toISOString()
const section = post.value.category ? t(`blog.categories.${post.value.category}`) : undefined

useSeoMeta({
  title: post.value.title,
  description: post.value.description,
  author: siteConfig.name,
  ogType: 'article',
  articlePublishedTime: publishedIso,
  articleAuthor: [siteConfig.name],
  articleSection: section,
})

// The author is the site identity (`schemaOrg.identity` in `nuxt.config.ts`), linked automatically.
useSchemaOrg([
  defineArticle({
    '@type': 'BlogPosting',
    headline: post.value.title,
    description: post.value.description,
    datePublished: publishedIso,
    inLanguage: getLocaleLanguageTag(locale.value as SupportedLocale),
    articleSection: section ? [section] : undefined,
  }),
  defineBreadcrumb({
    itemListElement: [
      { name: t('nav.home'), item: localePath('/') },
      { name: t('blog.title'), item: localePath('/blog') },
      { name: post.value.title },
    ],
  }),
])
</script>

<template>
  <article v-if="post" class="py-16 md:py-20">
    <UContainer>
      <NuxtLink
        :to="localePath('/blog')"
        class="meta inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-primary"
      >
        <UIcon name="i-lucide-arrow-left" class="size-3.5" aria-hidden="true" />
        {{ t('blog.backToBlog') }}
      </NuxtLink>

      <header class="mt-8 max-w-3xl">
        <p class="meta flex flex-wrap items-center gap-x-2 gap-y-1">
          <NuxtLink
            v-if="post.category"
            :to="{ path: localePath('/blog'), query: { category: post.category } }"
            class="text-primary transition-colors duration-200 hover:text-crimson-300"
          >
            {{ t(`blog.categories.${post.category}`) }}
          </NuxtLink>
          <span v-if="post.category" aria-hidden="true">·</span>
          <time :datetime="post.date">{{ publishedOn }}</time>
          <template v-if="readingTime">
            <span aria-hidden="true">·</span>
            <span>{{ t('blog.minRead', { minutes: readingTime }) }}</span>
          </template>
        </p>
        <h1
          class="mt-4 font-serif text-4xl leading-tight font-medium tracking-tight text-neutral-100 md:text-5xl"
        >
          {{ post.title }}
        </h1>
        <p class="mt-5 font-serif text-xl text-neutral-300 italic">{{ post.description }}</p>
      </header>

      <ArticleBody :value="post" class="mt-12 border-t border-neutral-800 pt-10" />

      <footer class="mt-20 max-w-180">
        <section v-if="related?.length" aria-labelledby="related-heading">
          <h2 id="related-heading" class="eyebrow border-t border-neutral-800 pt-6">
            {{ t('blog.related') }}
          </h2>
          <div class="divide-y divide-neutral-800">
            <PostListItem
              v-for="item in related"
              :key="item.path"
              level="h3"
              :title="item.title"
              :description="item.description"
              :date="item.date"
              :category="item.category"
              :reading-time="item.readingTime"
              :to="item.path"
            />
          </div>
        </section>

        <p class="meta mt-8 flex items-center gap-2 border-t border-neutral-800 pt-6">
          <UIcon name="i-lucide-rss" class="size-3.5 text-primary" aria-hidden="true" />
          <i18n-t keypath="blog.subscribe" tag="span" scope="global">
            <template #rss>
              <NuxtLink :to="rssPath" external class="link-editorial">RSS</NuxtLink>
            </template>
            <template #atom>
              <NuxtLink :to="atomPath" external class="link-editorial">Atom</NuxtLink>
            </template>
          </i18n-t>
        </p>
      </footer>
    </UContainer>
  </article>
</template>
