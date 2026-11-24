<script setup lang="ts">
import { formatYearRange } from '#shared/utils'

defineProps<{
  projects: Array<{
    path: string
    title: string
    association: string
    summary?: string
    stack?: string[]
    startDate: string
    endDate?: string | null
  }>
}>()

const { t } = useI18n()
</script>

<template>
  <ol class="divide-y divide-neutral-800 border-y border-neutral-800">
    <li v-for="(project, index) in projects" :key="project.path">
      <NuxtLink
        :to="project.path"
        class="group grid gap-x-8 gap-y-3 py-8 transition-colors duration-200 md:grid-cols-[3rem_1fr_auto]"
      >
        <span class="meta pt-1 text-neutral-500" aria-hidden="true">
          {{ String(index + 1).padStart(2, '0') }}
        </span>

        <div>
          <h3
            class="font-serif text-2xl font-medium text-neutral-100 transition-colors duration-200 group-hover:text-primary"
          >
            {{ project.title }}
          </h3>
          <p class="mt-1 text-sm text-neutral-400">{{ project.association }}</p>
          <p v-if="project.summary" class="mt-3 max-w-2xl leading-7 text-neutral-300">
            {{ project.summary }}
          </p>
          <p v-if="project.stack?.length" class="meta mt-4">
            {{ project.stack.join(' · ') }}
          </p>
        </div>

        <div class="flex items-start gap-3 md:flex-col md:items-end">
          <span class="meta whitespace-nowrap">
            {{ formatYearRange(project.startDate, project.endDate, t('about.present')) }}
          </span>
          <UIcon
            name="i-lucide-arrow-up-right"
            class="size-5 text-neutral-500 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
            aria-hidden="true"
          />
        </div>
      </NuxtLink>
    </li>
  </ol>
</template>
