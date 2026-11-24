<script setup lang="ts">
import { formatMonthYear } from '#shared/utils'
import type { SupportedLocale } from '#shared/utils'

/**
 * A single Markdown page such as `/now` or `/uses`. The page 404s until its `index.md` exists,
 * and `useSiteSections` keeps its links hidden until then.
 */
const props = defineProps<{
  collection: 'now' | 'uses'
  /** i18n key for the eyebrow, e.g. `nav.now`. */
  labelKey: string
}>()

const route = useRoute()
const { locale, t } = useI18n()
const localePath = useLocalePath()

const { data: page } = await useAsyncData(
  `note-${props.collection}-${route.path}`,
  () => queryLocalePage<NotePage, typeof props.collection>(props.collection, route.path),
  { watch: [locale] },
)

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found' })
}

const updatedAt = computed(() =>
  page.value ? formatMonthYear(page.value.updatedAt, locale.value as SupportedLocale) : '',
)

useSeoMeta({
  title: () => page.value?.title,
  description: () => page.value?.description,
})

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [{ name: t('nav.home'), item: localePath('/') }, { name: t(props.labelKey) }],
  }),
])
</script>

<template>
  <article v-if="page" class="py-16 md:py-20">
    <UContainer>
      <header class="max-w-3xl">
        <p class="eyebrow">{{ t(labelKey) }}</p>
        <h1
          class="mt-3 font-serif text-4xl font-medium tracking-tight text-neutral-100 md:text-5xl"
        >
          {{ page.title }}
        </h1>
        <p class="mt-4 text-lg text-neutral-300">{{ page.description }}</p>
        <p class="meta mt-4">{{ t('note.updated', { date: updatedAt }) }}</p>
      </header>

      <ArticleBody :value="page" class="mt-12 border-t border-neutral-800 pt-10" />
    </UContainer>
  </article>
</template>
