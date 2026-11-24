<script setup lang="ts">
import { siteConfig } from '#shared/site.config'
import { feedPath } from '#shared/feed'
import { DEFAULT_LOCALE } from '#shared/utils'

// `MotionConfig reduced-motion="user"` in the template: visitors who ask the OS for reduced
// motion get every entrance animation skipped.

const i18nHead = useLocaleHead({ seo: true })
const { locale } = useI18n()

useHead(() => ({
  htmlAttrs: {
    lang: i18nHead.value.htmlAttrs?.lang,
  },
  link: [
    ...(i18nHead.value.link ?? []),
    // Feed autodiscovery: readers find the blog from any page of the site.
    {
      rel: 'alternate',
      type: 'application/rss+xml',
      title: `${siteConfig.name} — RSS`,
      href: feedPath('rss', locale.value, DEFAULT_LOCALE),
    },
    {
      rel: 'alternate',
      type: 'application/atom+xml',
      title: `${siteConfig.name} — Atom`,
      href: feedPath('atom', locale.value, DEFAULT_LOCALE),
    },
  ],
  meta: i18nHead.value.meta,
}))
</script>

<template>
  <MotionConfig reduced-motion="user">
    <div class="flex min-h-screen flex-col">
      <AppHeader />
      <main class="page-ambient flex-1 pt-16">
        <slot />
      </main>
      <AppFooter />
    </div>
  </MotionConfig>
</template>
