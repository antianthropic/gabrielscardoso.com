<script setup lang="ts">
import { formatDate } from '#shared/utils'
import type { SupportedLocale } from '#shared/utils'

const route = useRoute()
const { locale, t } = useI18n()
const localePath = useLocalePath()

const slug = computed(() => route.path)

const { data: entry } = await useAsyncData(
  `lab-entry-${slug.value}`,
  () => queryLocalePage<LabEntry, 'lab'>('lab', slug.value),
  { watch: [locale, slug] },
)

if (!entry.value) {
  throw createError({ statusCode: 404, statusMessage: 'Experiment not found' })
}

useSeoMeta({
  title: entry.value.title,
  description: entry.value.description,
})

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [
      { name: t('nav.home'), item: localePath('/') },
      { name: t('lab.title'), item: localePath('/lab') },
      { name: entry.value.title },
    ],
  }),
])
</script>

<template>
  <article v-if="entry" class="py-16 md:py-20">
    <UContainer>
      <NuxtLink
        :to="localePath('/lab')"
        class="meta inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-primary"
      >
        <UIcon name="i-lucide-arrow-left" class="size-3.5" aria-hidden="true" />
        {{ t('lab.back') }}
      </NuxtLink>

      <header class="mt-8 max-w-3xl">
        <p class="meta flex flex-wrap items-center gap-x-2">
          <span class="text-primary">{{ t(`lab.status.${entry.status}`) }}</span>
          <span aria-hidden="true">·</span>
          <time :datetime="entry.date">{{
            formatDate(entry.date, locale as SupportedLocale)
          }}</time>
          <template v-if="entry.stack?.length">
            <span aria-hidden="true">·</span>
            <span>{{ entry.stack.join(' · ') }}</span>
          </template>
        </p>
        <h1
          class="mt-4 font-serif text-4xl font-medium tracking-tight text-neutral-100 md:text-5xl"
        >
          {{ entry.title }}
        </h1>
        <p class="mt-5 font-serif text-xl text-neutral-300 italic">{{ entry.description }}</p>
        <UButton
          v-if="entry.repository"
          :to="entry.repository"
          target="_blank"
          color="neutral"
          variant="outline"
          icon="i-lucide-github"
          class="mt-6"
        >
          {{ t('lab.repository') }}
        </UButton>
      </header>

      <ArticleBody :value="entry" class="mt-12 border-t border-neutral-800 pt-10" />
    </UContainer>
  </article>
</template>
