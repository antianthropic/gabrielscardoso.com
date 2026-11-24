<script setup lang="ts">
import { formatYearRange } from '#shared/utils'

const { locale, t } = useI18n()

const { data: projects } = await useAsyncData(
  `projects-list-${locale.value}`,
  () =>
    queryLocaleCollection('projects', (collection) =>
      queryCollection(collection).order('startDate', 'DESC').all(),
    ),
  { watch: [locale] },
)

const selected = computed(() =>
  (projects.value ?? [])
    .filter((project) => project.featured)
    .sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER)),
)

const archive = computed(() => (projects.value ?? []).filter((project) => !project.featured))

useSeoMeta({
  title: t('projects.title'),
  description: t('projects.subtitle'),
})
</script>

<template>
  <div class="py-16 md:py-20">
    <UContainer>
      <header class="max-w-3xl">
        <p class="eyebrow">{{ t('projects.title') }}</p>
        <h1
          class="mt-3 font-serif text-4xl font-medium tracking-tight text-neutral-100 md:text-5xl"
        >
          {{ t('home.selectedWork.title') }}
        </h1>
        <p class="mt-4 text-lg text-neutral-300">{{ t('projects.subtitle') }}</p>
      </header>

      <section v-if="selected.length" class="mt-16" aria-labelledby="selected-heading">
        <h2 id="selected-heading" class="eyebrow mb-6 border-t border-neutral-800 pt-6">
          {{ t('projects.selected') }}
        </h2>
        <div class="grid gap-6 md:grid-cols-2">
          <ProjectCard
            v-for="project in selected"
            :key="project.path"
            :title="project.title"
            :association="project.association"
            :summary="project.summary"
            :stack="project.stack"
            :link="project.link"
            :image="project.image"
            :start-date="project.startDate"
            :end-date="project.endDate"
            :to="project.path"
          />
        </div>
      </section>

      <section v-if="archive.length" class="mt-20" aria-labelledby="archive-heading">
        <h2 id="archive-heading" class="eyebrow mb-2 border-t border-neutral-800 pt-6">
          {{ t('projects.archive') }}
          <span class="text-neutral-500">({{ archive.length }})</span>
        </h2>
        <ul class="divide-y divide-neutral-800">
          <li v-for="project in archive" :key="project.path">
            <NuxtLink
              :to="project.path"
              class="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-4 md:grid-cols-[9rem_1fr_1fr_auto]"
            >
              <span class="meta order-3 col-span-2 md:order-none md:col-span-1">
                {{ formatYearRange(project.startDate, project.endDate, t('about.present')) }}
              </span>
              <span
                class="font-medium text-neutral-100 transition-colors duration-200 group-hover:text-primary"
              >
                {{ project.title }}
              </span>
              <span class="hidden text-sm text-neutral-400 md:block">{{
                project.association
              }}</span>
              <UIcon
                name="i-lucide-arrow-right"
                class="size-4 text-neutral-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-primary"
                aria-hidden="true"
              />
            </NuxtLink>
          </li>
        </ul>
      </section>
    </UContainer>
  </div>
</template>
