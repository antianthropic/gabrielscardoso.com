<script setup lang="ts">
/**
 * Editorial section heading: a numbered mono label, a serif title and an optional link to the
 * full listing — "01 — Expertise / What I build."
 */
defineProps<{
  /** Two-digit section number, e.g. `01`. */
  index?: string
  label: string
  title: string
  /** Optional "see all" link rendered on the right. */
  to?: string
  linkLabel?: string
  /** Heading element id, so the section can be labelled with `aria-labelledby`. */
  id?: string
}>()
</script>

<template>
  <div
    class="mb-10 flex flex-col gap-4 border-t border-neutral-800 pt-6 sm:flex-row sm:items-end sm:justify-between"
  >
    <div>
      <p class="eyebrow">
        <span v-if="index" class="text-neutral-400">{{ index }} — </span>{{ label }}
      </p>
      <h2
        :id="id"
        class="mt-3 font-serif text-3xl font-medium tracking-tight text-neutral-100 md:text-4xl"
      >
        {{ title }}
      </h2>
    </div>

    <NuxtLink
      v-if="to && linkLabel"
      :to="to"
      class="group inline-flex items-center gap-1.5 self-start text-sm text-neutral-300 transition-colors duration-200 hover:text-primary sm:self-auto"
    >
      {{ linkLabel }}
      <UIcon
        name="i-lucide-arrow-right"
        class="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
      />
    </NuxtLink>
  </div>
</template>
