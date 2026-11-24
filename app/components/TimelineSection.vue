<script setup lang="ts">
import { formatDateRange } from '#shared/utils'
import type { SupportedLocale } from '#shared/utils'

export interface TimelineItem {
  id: string
  title: string
  subtitle: string
  description: string
  startDate: string
  endDate?: string | null
  badge?: string
}

defineProps<{
  items: TimelineItem[]
  title: string
}>()

const { t, locale } = useI18n()
</script>

<template>
  <section class="py-10">
    <h2 class="mb-6 font-serif text-2xl font-medium text-neutral-100">{{ title }}</h2>

    <ol class="divide-y divide-neutral-800 border-y border-neutral-800">
      <li v-for="item in items" :key="item.id" class="py-5">
        <div class="grid gap-1 md:grid-cols-[1fr_auto] md:gap-6">
          <div>
            <h3 class="font-medium text-neutral-100">{{ item.title }}</h3>
            <p class="text-sm text-neutral-300">{{ item.subtitle }}</p>
          </div>
          <p class="meta md:text-right">
            {{
              formatDateRange(
                item.startDate,
                item.endDate,
                t('about.present'),
                locale as SupportedLocale,
              )
            }}
            <span v-if="item.badge" class="block text-neutral-500">{{ item.badge }}</span>
          </p>
        </div>

        <!-- The full description belongs to the résumé; here it stays one click away. -->
        <details v-if="item.description" class="group mt-3">
          <summary
            class="inline-flex cursor-pointer list-none items-center gap-1 text-sm text-neutral-400 transition-colors duration-200 hover:text-primary [&::-webkit-details-marker]:hidden"
          >
            {{ t('about.details') }}
            <UIcon
              name="i-lucide-chevron-down"
              class="size-4 transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div
            class="mt-3 max-w-3xl text-sm leading-6 text-neutral-300 [&_li]:my-1.5 [&_ul]:list-disc [&_ul]:pl-5"
          >
            <MDC :value="item.description" tag="div" />
          </div>
        </details>
      </li>
    </ol>
  </section>
</template>
