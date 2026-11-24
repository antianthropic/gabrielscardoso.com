<script setup lang="ts">
import type { TocLink } from '@nuxt/content'

/**
 * The body of any long-form page — post, case study, lab note, `/now`, `/uses` — at reading width,
 * with a table of contents built from its `##` headings: collapsible above the text on small
 * screens, sticky beside it from `xl` up. A page with fewer than two headings gets no contents.
 */
const props = defineProps<{
  /** A parsed content page, as returned by `queryCollection(...).first()`. */
  value: { body?: { toc?: { links?: TocLink[] } } }
}>()

const { t } = useI18n()

const tocLinks = computed(() => props.value.body?.toc?.links ?? [])
const hasToc = computed(() => tocLinks.value.length > 1)
</script>

<template>
  <div
    class="grid gap-12"
    :class="hasToc ? 'xl:grid-cols-[minmax(0,45rem)_14rem] xl:justify-between' : undefined"
  >
    <div class="min-w-0">
      <!-- Sticks under the header while reading, so it needs the page surface behind it. -->
      <UContentToc
        v-if="hasToc"
        :links="tocLinks"
        :title="t('content.toc')"
        class="mb-8 bg-obsidian/90 lg:bg-obsidian/90 xl:hidden"
      />

      <div class="article-body max-w-180">
        <ContentRenderer :value="value" />
      </div>
    </div>

    <aside v-if="hasToc" class="hidden xl:block">
      <UContentToc
        :links="tocLinks"
        :title="t('content.toc')"
        highlight
        class="sticky top-24 bg-transparent"
      />
    </aside>
  </div>
</template>
