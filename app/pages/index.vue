<script setup lang="ts">
import { siteConfig } from '#shared/site.config'
import { readingTimeMinutes } from '#shared/reading-time'
import { countCountries, earliestStartDate, yearsSince } from '#shared/utils'

const profile = await useProfile()
const experiences =
  (await useContentItems<{ location: string; startDate: string; endDate?: string }>(
    'experiences',
  )) ?? []

const { locale, t } = useI18n()
const localePath = useLocalePath()

const { data: projects } = await useAsyncData(
  `home-projects-${locale.value}`,
  () =>
    queryLocaleCollection('projects', (collection) =>
      queryCollection(collection)
        .select(
          'path',
          'title',
          'association',
          'summary',
          'stack',
          'startDate',
          'endDate',
          'featured',
          'order',
        )
        .all(),
    ),
  { watch: [locale] },
)

const featuredProjects = computed(() =>
  (projects.value ?? [])
    .filter((project) => project.featured)
    .sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER)),
)

const { data: latestPosts } = await useAsyncData(
  `latest-posts-${locale.value}`,
  async () => {
    const items = await queryLocaleCollection('blog', (collection) =>
      queryCollection(collection).order('date', 'DESC').all(),
    )
    return items.slice(0, 3).map((post) => ({
      path: post.path,
      title: post.title,
      description: post.description,
      date: post.date,
      category: post.category,
      readingTime: readingTimeMinutes(post.body),
    }))
  },
  { watch: [locale] },
)

/** Counted from content, so the numbers keep themselves honest as entries are added. */
const stats = computed(() => {
  const firstStart = earliestStartDate(experiences)
  return [
    {
      value: firstStart ? `${yearsSince(firstStart)}+` : null,
      label: t('home.stats.years'),
    },
    { value: projects.value?.length || null, label: t('home.stats.projects') },
    {
      value: countCountries(experiences.map((experience) => experience.location)) || null,
      label: t('home.stats.countries'),
    },
  ].filter((stat) => stat.value !== null)
})

useSeoMeta({
  title: t('site.role'),
  description: profile?.statement || siteConfig.description,
})
</script>

<template>
  <div>
    <HeroSection
      v-if="profile"
      :statement="profile.statement"
      :headline="profile.headline"
      :location="profile.location"
    />

    <section v-if="stats.length" :aria-label="t('home.stats.label')">
      <UContainer>
        <dl class="grid grid-cols-3 divide-x divide-neutral-800 border-b border-neutral-800">
          <div
            v-for="stat in stats"
            :key="stat.label"
            class="flex flex-col py-8 pr-4 pl-4 first:pl-0"
          >
            <dt class="meta order-2 mt-2">{{ stat.label }}</dt>
            <dd class="order-1 font-serif text-4xl font-medium text-neutral-100 md:text-5xl">
              {{ stat.value }}
            </dd>
          </div>
        </dl>
      </UContainer>
    </section>

    <DisciplinesSection v-if="profile?.disciplines?.length" :disciplines="profile.disciplines" />

    <section v-if="featuredProjects.length" class="pb-20" aria-labelledby="work-heading">
      <UContainer>
        <SectionHeading
          id="work-heading"
          index="02"
          :label="t('home.selectedWork.label')"
          :title="t('home.selectedWork.title')"
          :to="localePath('/projects')"
          :link-label="t('home.selectedWork.viewAll')"
        />
        <WorkList :projects="featuredProjects" />
      </UContainer>
    </section>

    <section v-if="latestPosts?.length" class="pb-24" aria-labelledby="writing-heading">
      <UContainer>
        <SectionHeading
          id="writing-heading"
          index="03"
          :label="t('home.writing.label')"
          :title="t('home.writing.title')"
          :to="localePath('/blog')"
          :link-label="t('home.writing.viewAll')"
        />
        <div class="divide-y divide-neutral-800 border-y border-neutral-800">
          <PostListItem
            v-for="post in latestPosts"
            :key="post.path"
            level="h3"
            :title="post.title"
            :description="post.description"
            :date="post.date"
            :category="post.category"
            :reading-time="post.readingTime"
            :to="post.path"
          />
        </div>
      </UContainer>
    </section>
  </div>
</template>
