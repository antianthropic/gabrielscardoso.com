<script setup lang="ts">
import { formatDate } from '#shared/utils'
import type { SupportedLocale } from '#shared/utils'

const { locale, t } = useI18n()
const localePath = useLocalePath()

const { data: entries } = await useAsyncData(
  `lab-list-${locale.value}`,
  () =>
    queryLocaleCollection('lab', (collection) =>
      queryCollection(collection)
        .select('path', 'title', 'description', 'date', 'status', 'stack', 'repository')
        .order('date', 'DESC')
        .all(),
    ),
  { watch: [locale] },
)

useSeoMeta({
  title: t('lab.title'),
  description: t('lab.subtitle'),
  // An empty lab is not worth indexing; it starts counting once there is something in it.
  robots: () => (entries.value?.length ? undefined : 'noindex, follow'),
})
</script>

<template>
  <div class="py-16 md:py-20">
    <UContainer>
      <header class="max-w-3xl">
        <p class="eyebrow">{{ t('lab.title') }}</p>
        <h1
          class="mt-3 font-serif text-4xl font-medium tracking-tight text-neutral-100 md:text-5xl"
        >
          {{ t('lab.subtitle') }}
        </h1>
      </header>

      <!-- An editorial list, like the writing page: it reads the same with one entry or twenty. -->
      <ul
        v-if="entries?.length"
        class="mt-12 max-w-4xl divide-y divide-neutral-800 border-y border-neutral-800"
      >
        <li v-for="entry in entries" :key="entry.path">
          <article class="group relative py-8">
            <p class="meta flex flex-wrap items-center gap-x-2">
              <span class="text-primary">{{ t(`lab.status.${entry.status}`) }}</span>
              <span aria-hidden="true">·</span>
              <time :datetime="entry.date">{{
                formatDate(entry.date, locale as SupportedLocale)
              }}</time>
            </p>
            <h2
              class="mt-3 font-serif text-2xl font-medium text-neutral-100 transition-colors duration-200 group-hover:text-primary"
            >
              <NuxtLink :to="entry.path" class="after:absolute after:inset-0">
                {{ entry.title }}
              </NuxtLink>
            </h2>
            <p class="mt-2 max-w-2xl leading-7 text-neutral-300">{{ entry.description }}</p>
            <p v-if="entry.stack?.length" class="meta mt-4">{{ entry.stack.join(' · ') }}</p>
          </article>
        </li>
      </ul>

      <div v-else class="mt-12 max-w-2xl border-t border-neutral-800 pt-8">
        <UIcon name="i-lucide-flask-conical" class="size-6 text-primary" aria-hidden="true" />
        <p class="mt-4 text-lg leading-8 text-neutral-300">{{ t('lab.empty') }}</p>
        <UButton
          :to="localePath('/blog')"
          color="neutral"
          variant="outline"
          trailing-icon="i-lucide-arrow-right"
          class="mt-6"
        >
          {{ t('home.writing.viewAll') }}
        </UButton>
      </div>
    </UContainer>
  </div>
</template>
