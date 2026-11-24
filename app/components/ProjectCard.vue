<script setup lang="ts">
import { formatDateRange, isActive } from '#shared/utils'
import type { SupportedLocale } from '#shared/utils'

defineProps<{
  title: string
  association: string
  summary?: string
  stack?: string[]
  link?: string
  image?: string
  startDate: string
  endDate?: string | null
  to?: string
}>()

const { t, locale } = useI18n()
</script>

<template>
  <article
    class="group relative flex h-full flex-col border border-neutral-800 bg-neutral-900/40 transition-colors duration-200 hover:border-crimson-700/70"
  >
    <div v-if="image" class="overflow-hidden border-b border-neutral-800">
      <NuxtImg
        :src="image"
        :alt="title"
        width="640"
        height="360"
        class="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        loading="lazy"
      />
    </div>

    <div class="flex flex-1 flex-col p-6">
      <div class="flex items-start justify-between gap-3">
        <div>
          <h3 class="font-serif text-2xl font-medium text-neutral-100">
            <NuxtLink v-if="to" :to="to" class="after:absolute after:inset-0">{{ title }}</NuxtLink>
            <template v-else>{{ title }}</template>
          </h3>
          <p class="mt-1 text-sm text-neutral-300">{{ association }}</p>
        </div>
        <UBadge v-if="isActive(endDate)" color="primary" variant="subtle" size="sm">
          {{ t('projects.active') }}
        </UBadge>
      </div>

      <p v-if="summary" class="mt-4 flex-1 text-sm leading-6 text-neutral-300">{{ summary }}</p>

      <p v-if="stack?.length" class="meta mt-4">{{ stack.join(' · ') }}</p>

      <div class="mt-6 flex items-center justify-between gap-3 border-t border-neutral-800 pt-4">
        <span class="meta">
          {{ formatDateRange(startDate, endDate, t('about.present'), locale as SupportedLocale) }}
        </span>
        <!-- Above the stretched card link, so the external link stays separately clickable. -->
        <UButton
          v-if="link"
          :to="link"
          target="_blank"
          color="neutral"
          variant="link"
          size="sm"
          trailing-icon="i-lucide-external-link"
          class="relative z-10"
        >
          {{ t('projects.viewProject') }}
        </UButton>
      </div>
    </div>
  </article>
</template>
