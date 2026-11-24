<script setup lang="ts">
import { repositoryUrl, siteConfig } from '#shared/site.config'
import { feedPath } from '#shared/feed'
import { DEFAULT_LOCALE } from '#shared/utils'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const sections = useSiteSections()

type FooterLink = { label: string; to: string; external?: boolean }

const siteLinks = computed<FooterLink[]>(() =>
  [
    { label: t('nav.about'), to: localePath('/about') },
    { label: t('nav.work'), to: localePath('/projects') },
    { label: t('nav.writing'), to: localePath('/blog') },
    sections.value.lab ? { label: t('nav.lab'), to: localePath('/lab') } : null,
    { label: t('nav.resume'), to: localePath('/cv') },
    { label: t('nav.coverLetter'), to: localePath('/cover-letter') },
  ].filter((link) => link !== null),
)

const moreLinks = computed<FooterLink[]>(() =>
  [
    sections.value.now ? { label: t('nav.now'), to: localePath('/now') } : null,
    sections.value.uses ? { label: t('nav.uses'), to: localePath('/uses') } : null,
    { label: t('nav.contact'), to: localePath('/contact') },
    // A plain file, not a page: skip the router so the browser opens the XML itself.
    { label: t('nav.rss'), to: feedPath('rss', locale.value, DEFAULT_LOCALE), external: true },
  ].filter((link) => link !== null),
)

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-neutral-800/80 bg-obsidian print:hidden">
    <UContainer class="py-16">
      <div class="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p class="max-w-sm font-serif text-3xl leading-tight font-medium text-neutral-100">
            {{ t('footer.cta') }}
          </p>
          <UButton
            :to="localePath('/contact')"
            color="primary"
            class="mt-6"
            trailing-icon="i-lucide-arrow-right"
          >
            {{ t('home.cta') }}
          </UButton>
        </div>

        <nav :aria-label="t('footer.site')">
          <p class="eyebrow text-neutral-400">{{ t('footer.site') }}</p>
          <ul class="mt-4 space-y-2.5">
            <li v-for="link in siteLinks" :key="link.to">
              <NuxtLink
                :to="link.to"
                class="text-sm text-neutral-300 transition-colors duration-200 hover:text-primary"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <nav :aria-label="t('footer.more')">
          <p class="eyebrow text-neutral-400">{{ t('footer.more') }}</p>
          <ul class="mt-4 space-y-2.5">
            <li v-for="link in moreLinks" :key="link.to">
              <NuxtLink
                :to="link.to"
                :external="link.external"
                class="text-sm text-neutral-300 transition-colors duration-200 hover:text-primary"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <div>
          <p class="eyebrow text-neutral-400">{{ t('footer.elsewhere') }}</p>
          <ul class="mt-4 space-y-2.5">
            <li v-for="social in siteConfig.socials" :key="social.id">
              <NuxtLink
                :to="social.href"
                target="_blank"
                rel="me noopener"
                class="text-sm text-neutral-300 transition-colors duration-200 hover:text-primary"
              >
                {{ social.label }}
              </NuxtLink>
            </li>
          </ul>
          <div class="mt-4 text-sm">
            <SupportButton show-label />
          </div>
        </div>
      </div>

      <div
        class="mt-16 flex flex-col gap-3 border-t border-neutral-800 pt-8 text-sm text-neutral-400 sm:flex-row sm:items-center sm:justify-between"
      >
        <p>&copy; {{ t('footer.copyright') }}</p>
        <p class="font-serif text-base text-neutral-300 italic">{{ siteConfig.motto }}</p>
        <NuxtLink
          :to="repositoryUrl"
          target="_blank"
          class="transition-colors duration-200 hover:text-primary"
        >
          {{ t('footer.source') }}
        </NuxtLink>
      </div>
    </UContainer>
  </footer>
</template>
