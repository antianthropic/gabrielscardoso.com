<script setup lang="ts">
import { siteConfig } from '#shared/site.config'
import {
  causeTypeLabels,
  documentPdfPath,
  employmentTypeLabels,
  gravatarUrl,
  sortByRecency,
} from '#shared/utils'
import type { SupportedLocale } from '#shared/utils'

const profile = await useProfile()
const tiers = (await useContentItems<SkillTier>('skills')) ?? []
const experiences =
  (await useContentItems<{
    title: string
    company: string
    employmentType: string
    location: string
    description: string
    startDate: string
    endDate?: string
  }>('experiences')) ?? []

const education =
  (await useContentItems<{
    degree: string
    course: string
    school: string
    description: string
    startDate: string
    endDate?: string
  }>('education')) ?? []

const volunteering =
  (await useContentItems<{
    role: string
    organisation: string
    cause: string
    description: string
    startDate: string
    endDate?: string
  }>('volunteering')) ?? []

const { t, locale } = useI18n()
const localePath = useLocalePath()

const sortedTiers = computed(() =>
  [...tiers].sort(
    (a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER),
  ),
)

const experienceItems = computed(() =>
  sortByRecency(experiences).map((item, index) => ({
    id: `exp-${index}`,
    title: item.title,
    subtitle: `${item.company} · ${item.location}`,
    description: item.description,
    startDate: item.startDate,
    endDate: item.endDate,
    badge: employmentTypeLabels[item.employmentType] || item.employmentType,
  })),
)

const educationItems = computed(() =>
  sortByRecency(education).map((item, index) => ({
    id: `edu-${index}`,
    title: `${item.degree} — ${item.course}`,
    subtitle: item.school,
    description: item.description,
    startDate: item.startDate,
    endDate: item.endDate,
  })),
)

const volunteeringItems = computed(() =>
  sortByRecency(volunteering).map((item, index) => ({
    id: `vol-${index}`,
    title: item.role,
    subtitle: item.organisation,
    description: item.description,
    startDate: item.startDate,
    endDate: item.endDate,
    badge: causeTypeLabels[item.cause] || item.cause,
  })),
)

const cvPdf = computed(() => documentPdfPath('cv', locale.value as SupportedLocale))

useSeoMeta({
  title: t('about.title'),
  description: profile?.statement || profile?.headline,
})
</script>

<template>
  <div class="py-16 md:py-20">
    <UContainer>
      <header v-if="profile" class="grid gap-8 md:grid-cols-[auto_1fr] md:items-center md:gap-10">
        <img
          :src="gravatarUrl(siteConfig.avatar.gravatarHash, 240)"
          :alt="siteConfig.name"
          width="120"
          height="120"
          class="size-24 rounded-full object-cover ring-1 ring-neutral-700 md:size-30"
        />
        <div>
          <p class="eyebrow">{{ t('about.title') }}</p>
          <h1
            class="mt-3 font-serif text-4xl font-medium tracking-tight text-neutral-100 md:text-5xl"
          >
            {{ siteConfig.name }}
          </h1>
          <p class="mt-3 max-w-2xl text-lg text-neutral-300">
            {{ profile.statement || t('site.role') }}
          </p>
          <p class="meta mt-3">{{ t('home.basedIn', { location: profile.location }) }}</p>
        </div>
      </header>

      <div class="mt-16 grid gap-16 lg:grid-cols-[1fr_20rem]">
        <section v-if="profile?.biography" aria-labelledby="biography-heading">
          <h2 id="biography-heading" class="sr-only">{{ t('about.biography') }}</h2>
          <!-- MDC wraps the paragraphs in its own element, so spacing targets every paragraph. -->
          <div
            class="max-w-180 font-serif text-xl leading-relaxed text-neutral-200 [&_p]:mt-0 [&_p]:mb-6"
          >
            <MDC :value="profile.biography" tag="div" />
            <p class="text-neutral-400 italic">{{ profile.headline }}</p>
          </div>
        </section>

        <aside
          class="flex flex-col gap-3 self-start border-t border-neutral-800 pt-6 lg:sticky lg:top-24"
        >
          <p class="eyebrow text-neutral-400">{{ t('nav.resume') }}</p>
          <UButton
            :to="localePath('/cv')"
            color="primary"
            trailing-icon="i-lucide-arrow-right"
            block
          >
            {{ t('about.resumeCta') }}
          </UButton>
          <UButton
            :to="cvPdf"
            external
            color="neutral"
            variant="outline"
            icon="i-lucide-file-down"
            block
          >
            {{ t('about.downloadPdf') }}
          </UButton>
        </aside>
      </div>

      <section
        v-if="profile?.principles?.length"
        class="mt-20"
        aria-labelledby="principles-heading"
      >
        <h2
          id="principles-heading"
          class="mb-8 border-t border-neutral-800 pt-6 font-serif text-3xl font-medium text-neutral-100"
        >
          {{ t('about.principles') }}
        </h2>
        <ol class="grid gap-x-12 gap-y-10 md:grid-cols-2">
          <li v-for="(principle, index) in profile.principles" :key="principle.title">
            <p class="meta text-neutral-500">{{ String(index + 1).padStart(2, '0') }}</p>
            <h3 class="mt-2 font-serif text-xl font-medium text-neutral-100">
              {{ principle.title }}
            </h3>
            <p class="mt-2 leading-7 text-neutral-300">{{ principle.body }}</p>
          </li>
        </ol>
      </section>

      <section v-if="sortedTiers.length" class="mt-20" aria-labelledby="expertise-heading">
        <h2
          id="expertise-heading"
          class="mb-8 border-t border-neutral-800 pt-6 font-serif text-3xl font-medium text-neutral-100"
        >
          {{ t('about.expertise') }}
        </h2>
        <StackTiers :tiers="sortedTiers" />
      </section>

      <div class="mt-10">
        <TimelineSection
          v-if="experienceItems.length"
          :title="t('about.experience')"
          :items="experienceItems"
        />

        <TimelineSection
          v-if="educationItems.length"
          :title="t('about.education')"
          :items="educationItems"
        />

        <TimelineSection
          v-if="volunteeringItems.length"
          :title="t('about.volunteering')"
          :items="volunteeringItems"
        />
      </div>
    </UContainer>
  </div>
</template>
