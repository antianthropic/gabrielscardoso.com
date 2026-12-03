<script setup lang="ts">
import { siteConfig } from '#shared/site.config'
import type { SiteDocument } from '#shared/site.config'
import {
  documentPdfPath,
  documentRouteSlug,
  formatMonthYear,
  slugify,
  stripFrontmatter,
} from '#shared/utils'
import type { CollectionBase, SupportedLocale } from '#shared/utils'
import { toDocumentBlocks } from '#shared/document-blocks'
import type { InlineRun } from '#shared/document-blocks'
import { buildDocumentModel, plainText } from '#shared/document-model'
import type { DocumentSection } from '#shared/document-model'

const props = defineProps<{
  /** Content collection that backs this page, e.g. `cv` or `coverLetter`. */
  collection: CollectionBase
  /** i18n key for the page eyebrow and document title, e.g. `nav.cv`. */
  labelKey: string
  /** Basename for downloaded files, without extension. Defaults to the slugified site name. */
  filename?: string
  /** Optional cross-link to the sibling document (CV ↔ cover letter). */
  related?: SiteDocument
  /** i18n key for the sentence introducing the related document. */
  relatedHintKey?: string
}>()

const route = useRoute()
const { locale, t } = useI18n()
const localePath = useLocalePath()

const { data: document } = await useAsyncData(
  `document-${props.collection}-${route.path}`,
  () => queryLocalePage<DocumentPage, typeof props.collection>(props.collection, route.path),
  { watch: [locale] },
)

if (!document.value) {
  throw createError({ statusCode: 404, statusMessage: 'Document not found' })
}

const markdown = computed(() => stripFrontmatter(document.value?.rawbody ?? ''))
const filename = computed(
  () => props.filename ?? `${slugify(siteConfig.name)}-${documentRouteSlug(props.collection)}`,
)
const pdfPath = computed(() => documentPdfPath(props.collection, locale.value as SupportedLocale))
const updatedAt = computed(() =>
  document.value ? formatMonthYear(document.value.updatedAt, locale.value as SupportedLocale) : '',
)
const documentTitle = computed(() => `${t(props.labelKey)} — ${siteConfig.name}`)
const relatedTo = computed(() => {
  if (!props.related?.to) return props.related?.href
  return localePath(props.related.to)
})
const relatedExternal = computed(() => !props.related?.to)

const isLetter = computed(() => props.collection === 'coverLetter')

// The page is built from the same tree the PDF is typeset from, so both always say the same thing.
const model = computed(() => buildDocumentModel(toDocumentBlocks(document.value?.body)))

/** Closing paragraphs of a letter sit after the last bullet of its final section. */
const letterSections = computed(() =>
  model.value.sections.map((section) => {
    const lastBullet = section.lead.findLastIndex((block) => block.type === 'bullet')
    return {
      title: section.title,
      bullets: section.lead.filter((block) => block.type === 'bullet'),
      closing: section.lead.slice(lastBullet + 1).filter((block) => block.type === 'paragraph'),
    }
  }),
)

// A letter ends with a sign-off, then the name on the next line: that paragraph carries a newline.
function isSignature(runs: InlineRun[]) {
  return plainText(runs).includes('\n')
}

function contactIcon(item: InlineRun[]) {
  if (item.some((run) => run.href?.startsWith('mailto:'))) return 'i-lucide-mail'
  if (/^\+?[\d\s().-]{7,}$/.test(plainText(item))) return 'i-lucide-phone'
  return 'i-lucide-map-pin'
}

function sectionIndex(index: number) {
  return String(index + 1).padStart(2, '0')
}

const sections = computed<DocumentSection[]>(() => model.value.sections)

useSeoMeta({
  title: () => documentTitle.value,
  description: () => document.value?.description,
})

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [{ name: t('nav.home'), item: localePath('/') }, { name: t(props.labelKey) }],
  }),
])
</script>

<template>
  <div v-if="document" class="document-page py-16 md:py-20 print:py-0">
    <UContainer>
      <header>
        <p class="eyebrow">{{ t(labelKey) }}</p>
        <h1
          class="mt-3 font-serif text-4xl font-medium tracking-tight text-neutral-100 md:text-5xl"
        >
          {{ model.name ?? siteConfig.name }}
        </h1>
        <p v-if="model.headline" class="mt-4 max-w-2xl font-serif text-xl text-neutral-300">
          <DocumentRuns :runs="model.headline" />
        </p>

        <ul v-if="model.contact.length" class="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          <li
            v-for="(item, index) in model.contact"
            :key="index"
            class="meta flex items-center gap-2"
          >
            <UIcon :name="contactIcon(item)" class="size-3.5 text-neutral-500" aria-hidden="true" />
            <span><DocumentRuns :runs="item" /></span>
          </li>
        </ul>

        <ul v-if="model.links.length" class="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          <li v-for="(item, index) in model.links" :key="index" class="text-sm">
            <DocumentRuns :runs="item" link-class="link-editorial" />
            <UIcon
              name="i-lucide-arrow-up-right"
              class="ml-0.5 inline size-3.5 align-text-bottom text-neutral-500"
              aria-hidden="true"
            />
          </li>
        </ul>
      </header>

      <div
        class="mt-10 flex flex-col gap-4 border-y border-neutral-800 py-4 sm:flex-row sm:items-center sm:justify-between print:hidden"
      >
        <p class="meta">{{ t('document.updated', { date: updatedAt }) }}</p>

        <DocumentActions
          :markdown="markdown"
          :pdf-path="pdfPath"
          :filename="filename"
          :document-title="documentTitle"
        />
      </div>

      <!-- Letter: one column at reading width, in the serif voice of the about biography. -->
      <div v-if="isLetter" class="mt-12 max-w-180">
        <div class="space-y-6 font-serif text-xl leading-relaxed text-neutral-200">
          <template v-for="(block, index) in model.intro" :key="index">
            <p v-if="block.type === 'paragraph'"><DocumentRuns :runs="block.runs" /></p>
          </template>
        </div>

        <section
          v-for="(section, index) in letterSections"
          :key="index"
          class="mt-12 border-t border-neutral-800 pt-6"
        >
          <h2 class="eyebrow">{{ section.title }}</h2>

          <ol class="mt-6 space-y-5">
            <li
              v-for="(bullet, i) in section.bullets"
              :key="i"
              class="grid grid-cols-[2.5rem_1fr] gap-x-2"
            >
              <span class="meta pt-1.5 text-neutral-500" aria-hidden="true">
                {{ sectionIndex(i) }}
              </span>
              <p class="text-lg leading-8 text-neutral-200">
                <DocumentRuns :runs="bullet.runs" />
              </p>
            </li>
          </ol>

          <div class="mt-10 space-y-6 font-serif text-xl leading-relaxed text-neutral-200">
            <template v-for="(block, i) in section.closing" :key="i">
              <p
                v-if="isSignature(block.runs)"
                class="pt-4 whitespace-pre-line text-neutral-300 italic"
              >
                <DocumentRuns :runs="block.runs" />
              </p>
              <p v-else><DocumentRuns :runs="block.runs" /></p>
            </template>
          </div>
        </section>
      </div>

      <!-- CV: a numbered, two-column rhythm, the section name on the left like an index. -->
      <div v-else class="mt-4">
        <section
          v-for="(section, index) in sections"
          :key="index"
          class="grid gap-x-12 gap-y-6 border-b border-neutral-800 py-12 last:border-b-0 lg:grid-cols-[13rem_1fr] print:break-inside-auto"
        >
          <header class="self-start lg:sticky lg:top-24">
            <p class="meta text-neutral-500" aria-hidden="true">{{ sectionIndex(index) }}</p>
            <h2 class="mt-2 font-serif text-2xl font-medium tracking-tight text-neutral-100">
              {{ section.title }}
            </h2>
          </header>

          <DocumentSectionBody :section="section" />
        </section>
      </div>

      <p
        v-if="related && relatedTo && relatedHintKey"
        class="mt-8 border-t border-neutral-800 pt-6 text-sm text-neutral-400 print:hidden"
      >
        {{ t(relatedHintKey) }}
        <NuxtLink
          :to="relatedTo"
          :target="relatedExternal ? '_blank' : undefined"
          class="link-editorial"
        >
          {{ t(related.labelKey) }}
          <UIcon
            v-if="relatedExternal"
            name="i-lucide-external-link"
            class="inline size-3.5 align-text-bottom"
          />
        </NuxtLink>
      </p>
    </UContainer>
  </div>
</template>
