<script setup lang="ts">
import { blogCategories } from '#shared/content-schemas'
import type { BlogCategory } from '#shared/content-schemas'
import { feedPath } from '#shared/feed'
import { readingTimeMinutes } from '#shared/reading-time'
import { DEFAULT_LOCALE } from '#shared/utils'

const { locale, t } = useI18n()
const route = useRoute()

const { data: posts } = await useAsyncData(
  `blog-list-${locale.value}`,
  async () => {
    const items = await queryLocaleCollection('blog', (collection) =>
      queryCollection(collection).order('date', 'DESC').all(),
    )
    return items.map((post) => ({
      path: post.path,
      title: post.title,
      description: post.description,
      date: post.date,
      category: post.category,
      readingTime: readingTimeMinutes(post.body),
    }))
  },
  { watch: [locale] },
)

/** Only categories that have at least one post become filters. */
const categories = computed(() =>
  blogCategories.filter((category) => posts.value?.some((post) => post.category === category)),
)

/** The filter lives in the query string, so a filtered list can be linked to. */
const activeCategory = computed<BlogCategory | null>(() => {
  const value = route.query.category
  return typeof value === 'string' && (blogCategories as readonly string[]).includes(value)
    ? (value as BlogCategory)
    : null
})

const visiblePosts = computed(() =>
  activeCategory.value
    ? (posts.value ?? []).filter((post) => post.category === activeCategory.value)
    : (posts.value ?? []),
)

const rssPath = computed(() => feedPath('rss', locale.value, DEFAULT_LOCALE))
const atomPath = computed(() => feedPath('atom', locale.value, DEFAULT_LOCALE))

useSeoMeta({
  title: t('blog.title'),
  description: t('blog.subtitle'),
})
</script>

<template>
  <div class="py-16 md:py-20">
    <UContainer>
      <header class="max-w-3xl">
        <p class="eyebrow">{{ t('blog.title') }}</p>
        <h1
          class="mt-3 font-serif text-4xl font-medium tracking-tight text-neutral-100 md:text-5xl"
        >
          {{ t('home.writing.title') }}
        </h1>
        <p class="mt-4 text-lg text-neutral-300">{{ t('blog.subtitle') }}</p>
      </header>

      <nav
        v-if="categories.length > 1"
        :aria-label="t('blog.filter')"
        class="mt-12 border-t border-neutral-800 pt-6"
      >
        <ul class="flex flex-wrap gap-2">
          <li>
            <NuxtLink
              :to="{ query: {} }"
              :aria-current="activeCategory === null ? 'page' : undefined"
              class="inline-block rounded-sm border px-3 py-1 font-mono text-xs uppercase tracking-wider transition-colors duration-200"
              :class="
                activeCategory === null
                  ? 'border-crimson-700 text-neutral-100'
                  : 'border-neutral-800 text-neutral-400 hover:text-neutral-100'
              "
            >
              {{ t('blog.all') }}
            </NuxtLink>
          </li>
          <li v-for="category in categories" :key="category">
            <NuxtLink
              :to="{ query: { category } }"
              :aria-current="activeCategory === category ? 'page' : undefined"
              class="inline-block rounded-sm border px-3 py-1 font-mono text-xs uppercase tracking-wider transition-colors duration-200"
              :class="
                activeCategory === category
                  ? 'border-crimson-700 text-neutral-100'
                  : 'border-neutral-800 text-neutral-400 hover:text-neutral-100'
              "
            >
              {{ t(`blog.categories.${category}`) }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div
        v-if="visiblePosts.length"
        class="mt-8 max-w-4xl divide-y divide-neutral-800 border-y border-neutral-800"
      >
        <PostListItem
          v-for="post in visiblePosts"
          :key="post.path"
          :title="post.title"
          :description="post.description"
          :date="post.date"
          :category="post.category"
          :reading-time="post.readingTime"
          :to="post.path"
        />
      </div>
      <p v-else class="mt-8 text-neutral-400">{{ t('blog.empty') }}</p>

      <p class="meta mt-10 flex items-center gap-2">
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
    </UContainer>
  </div>
</template>
