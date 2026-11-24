<script setup lang="ts">
import { siteConfig } from '#shared/site.config'
import { gravatarUrl } from '#shared/utils'

const props = defineProps<{
  /** What kind of engineer this is, in one sentence. Falls back to the job title. */
  statement?: string
  /** The conceptual axis of the site, set in italic under the statement. */
  headline?: string
  location: string
}>()

const { t } = useI18n()
const localePath = useLocalePath()

const avatarSrc = gravatarUrl(siteConfig.avatar.gravatarHash, 320)
</script>

<template>
  <section
    class="flex min-h-[calc(100svh-var(--ui-header-height))] items-center border-b border-neutral-800/80 py-16"
  >
    <!--
      Fills the first screen below the fixed header, so the rest of the page only starts after a
      scroll. `svh` is the viewport with the mobile browser bars showing, so nothing peeks in there.
    -->
    <UContainer class="w-full">
      <div class="grid items-center gap-8 md:grid-cols-[1fr_auto] md:gap-16">
        <Motion
          :initial="{ opacity: 0, y: 8 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.25 }"
        >
          <p class="eyebrow">{{ siteConfig.tagline }}</p>

          <h1
            class="mt-6 max-w-3xl font-serif text-4xl leading-[1.1] font-medium tracking-tight text-neutral-100 sm:text-5xl lg:text-6xl"
          >
            {{ props.statement || t('site.role') }}
          </h1>

          <p
            v-if="props.headline"
            class="mt-6 max-w-2xl font-serif text-xl text-neutral-300 italic md:text-2xl"
          >
            {{ props.headline }}
          </p>

          <p class="meta mt-6">
            {{ t('home.basedIn', { location: props.location }) }}
          </p>

          <div class="mt-10 flex flex-wrap gap-3">
            <UButton
              :to="localePath('/projects')"
              size="lg"
              color="primary"
              trailing-icon="i-lucide-arrow-right"
            >
              {{ t('home.exploreWork') }}
            </UButton>
            <UButton :to="localePath('/cv')" size="lg" color="neutral" variant="outline">
              {{ t('home.resume') }}
            </UButton>
          </div>
        </Motion>

        <!-- On phones the portrait leads the hero; from `md` up it sits in its own column on the right. -->
        <Motion
          class="order-first md:order-none"
          :initial="{ opacity: 0 }"
          :animate="{ opacity: 1 }"
          :transition="{ duration: 0.25, delay: 0.05 }"
        >
          <div class="relative size-28 sm:size-32 md:size-44 lg:size-52">
            <img
              :src="avatarSrc"
              :alt="siteConfig.name"
              width="208"
              height="208"
              class="size-full rounded-full object-cover ring-1 ring-neutral-700"
              fetchpriority="high"
            />
            <span
              class="absolute right-[9%] bottom-[9%] size-3 rounded-full bg-crimson ring-4 ring-obsidian"
              aria-hidden="true"
            />
          </div>
        </Motion>
      </div>
    </UContainer>
  </section>
</template>
