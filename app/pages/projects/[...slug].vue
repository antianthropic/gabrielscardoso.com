<script setup lang="ts">
import { hasBody } from '#shared/reading-time'
import { formatDateRange } from '#shared/utils'
import type { SupportedLocale } from '#shared/utils'

const route = useRoute()
const { locale, t } = useI18n()
const localePath = useLocalePath()

const slug = computed(() => route.path)

const { data: project } = await useAsyncData(
  `project-${slug.value}`,
  () => queryLocalePage<ProjectPage, 'projects'>('projects', slug.value),
  { watch: [locale, slug] },
)

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found' })
}

const siteUrl = useRuntimeConfig().public.siteUrl

const caseStudy = computed(() => hasBody(project.value?.body))
const period = computed(() =>
  project.value
    ? formatDateRange(
        project.value.startDate,
        project.value.endDate,
        t('about.present'),
        locale.value as SupportedLocale,
      )
    : '',
)

useSeoMeta({
  title: project.value.title,
  description: (project.value.summary || project.value.description)?.slice(0, 160),
  ...(project.value.image && {
    ogImage: new URL(project.value.image, siteUrl).href,
    // Dimensions are unknown per project, so drop the site-wide 1200x630 hints.
    ogImageWidth: undefined,
    ogImageHeight: undefined,
    ogImageAlt: project.value.title,
  }),
})

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [
      { name: t('nav.home'), item: localePath('/') },
      { name: t('projects.title'), item: localePath('/projects') },
      { name: project.value.title },
    ],
  }),
])
</script>

<template>
  <article v-if="project" class="py-16 md:py-20">
    <UContainer>
      <NuxtLink
        :to="localePath('/projects')"
        class="meta inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-primary"
      >
        <UIcon name="i-lucide-arrow-left" class="size-3.5" aria-hidden="true" />
        {{ t('projects.back') }}
      </NuxtLink>

      <header class="mt-8 max-w-3xl">
        <p class="eyebrow">{{ project.association }}</p>
        <h1
          class="mt-3 font-serif text-4xl font-medium tracking-tight text-neutral-100 md:text-5xl"
        >
          {{ project.title }}
        </h1>
        <p v-if="project.summary" class="mt-5 text-xl leading-8 text-neutral-300">
          {{ project.summary }}
        </p>
      </header>

      <dl class="mt-10 grid gap-6 border-y border-neutral-800 py-6 sm:grid-cols-2 lg:grid-cols-4">
        <div v-if="project.role">
          <dt class="eyebrow text-neutral-500">{{ t('projects.role') }}</dt>
          <dd class="mt-2 text-sm text-neutral-100">{{ project.role }}</dd>
        </div>
        <div>
          <dt class="eyebrow text-neutral-500">{{ t('projects.period') }}</dt>
          <dd class="mt-2 text-sm text-neutral-100">{{ period }}</dd>
        </div>
        <div v-if="project.stack?.length" class="sm:col-span-2 lg:col-span-1">
          <dt class="eyebrow text-neutral-500">{{ t('projects.stack') }}</dt>
          <dd class="mt-2 font-mono text-sm text-neutral-100">{{ project.stack.join(' · ') }}</dd>
        </div>
        <div v-if="project.link">
          <dt class="sr-only">{{ t('projects.viewProject') }}</dt>
          <dd class="lg:text-right">
            <UButton
              :to="project.link"
              target="_blank"
              color="neutral"
              variant="outline"
              trailing-icon="i-lucide-external-link"
            >
              {{ t('projects.viewProject') }}
            </UButton>
          </dd>
        </div>
      </dl>

      <NuxtImg
        v-if="project.image"
        :src="project.image"
        :alt="project.title"
        width="1152"
        height="648"
        class="mt-10 aspect-video w-full border border-neutral-800 object-cover"
      />

      <ArticleBody v-if="caseStudy" :value="project" class="mt-14" />
    </UContainer>
  </article>
</template>
