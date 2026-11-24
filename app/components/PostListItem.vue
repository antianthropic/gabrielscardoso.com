<script setup lang="ts">
import { formatDate } from '#shared/utils'
import type { SupportedLocale } from '#shared/utils'
import type { BlogCategory } from '#shared/content-schemas'

const props = defineProps<{
  title: string
  description: string
  /** `YYYY-MM-DD`. */
  date: string
  to: string
  category?: BlogCategory
  readingTime?: number
  /** Heading level, so the item fits the outline of the page it is on. */
  level?: 'h2' | 'h3'
}>()

const { t, locale } = useI18n()
</script>

<template>
  <article class="group relative py-8">
    <p class="meta flex flex-wrap items-center gap-x-2 gap-y-1">
      <time :datetime="props.date">{{ formatDate(props.date, locale as SupportedLocale) }}</time>
      <template v-if="props.category">
        <span aria-hidden="true">·</span>
        <span class="text-primary">{{ t(`blog.categories.${props.category}`) }}</span>
      </template>
      <template v-if="props.readingTime">
        <span aria-hidden="true">·</span>
        <span>{{ t('blog.minRead', { minutes: props.readingTime }) }}</span>
      </template>
    </p>

    <component
      :is="props.level ?? 'h2'"
      class="mt-3 font-serif text-2xl font-medium text-neutral-100 transition-colors duration-200 group-hover:text-primary"
    >
      <!-- The whole item is clickable through the stretched link; the heading stays the link text. -->
      <NuxtLink :to="props.to" class="after:absolute after:inset-0">
        {{ props.title }}
      </NuxtLink>
    </component>

    <p class="mt-2 max-w-2xl leading-7 text-neutral-300">{{ props.description }}</p>
  </article>
</template>
