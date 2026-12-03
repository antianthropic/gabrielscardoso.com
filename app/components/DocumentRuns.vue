<script setup lang="ts">
import type { InlineRun } from '#shared/document-blocks'

/** Inline Markdown — emphasis, code and links — rendered from the runs a document is made of. */
defineProps<{
  runs: InlineRun[]
  /** Class for links, so a header can restyle them without a second component. */
  linkClass?: string
}>()

function isExternal(href: string) {
  return /^https?:\/\//.test(href)
}
</script>

<template>
  <template v-for="(run, index) in runs" :key="index">
    <a
      v-if="run.href"
      :href="run.href"
      :target="isExternal(run.href) ? '_blank' : undefined"
      :rel="isExternal(run.href) ? 'noopener noreferrer' : undefined"
      :class="linkClass ?? 'link-editorial'"
      >{{ run.text }}</a
    >
    <strong v-else-if="run.bold" class="font-semibold text-neutral-100">{{ run.text }}</strong>
    <em v-else-if="run.italic">{{ run.text }}</em>
    <code v-else-if="run.code" class="font-mono text-[0.9em]">{{ run.text }}</code>
    <template v-else>{{ run.text }}</template>
  </template>
</template>
