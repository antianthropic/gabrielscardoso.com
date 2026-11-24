<script setup lang="ts">
import { siteConfig } from '#shared/site.config'

const { t, locale, locales } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const route = useRoute()
const sections = useSiteSections()

/** The primary navigation. Everything else (now, uses, contact, feeds) lives in the footer. */
const navItems = computed(() =>
  [
    { label: t('nav.about'), to: localePath('/about'), icon: 'i-lucide-user' },
    { label: t('nav.work'), to: localePath('/projects'), icon: 'i-lucide-folder-kanban' },
    { label: t('nav.writing'), to: localePath('/blog'), icon: 'i-lucide-newspaper' },
    sections.value.lab
      ? { label: t('nav.lab'), to: localePath('/lab'), icon: 'i-lucide-flask-conical' }
      : null,
    { label: t('nav.resume'), to: localePath('/cv'), icon: 'i-lucide-id-card' },
  ].filter((item) => item !== null),
)

/** A section stays highlighted on its detail pages: `/blog/rust` keeps "Writing" active. */
function isCurrent(to: string) {
  return route.path === to || route.path.startsWith(`${to}/`)
}

const menuItems = computed(() => [
  navItems.value.map((item) => ({ label: item.label, icon: item.icon, to: item.to })),
  [{ label: t('nav.contact'), icon: 'i-lucide-mail', to: localePath('/contact') }],
])

const availableLocales = computed(() =>
  locales.value.filter((l) => typeof l !== 'string' && l.code !== locale.value),
)

const localeItems = computed(() => [
  availableLocales.value.map((l) => {
    const code = typeof l === 'string' ? l : l.code
    return {
      label: typeof l === 'string' ? l : l.name,
      to: { path: switchLocalePath(code) },
    }
  }),
])
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b border-neutral-800/80 bg-obsidian/85 backdrop-blur-md print:hidden"
  >
    <UContainer class="flex h-16 items-center justify-between gap-6">
      <!-- The name is the site's crest, the one place bronze belongs outside the monogram. -->
      <NuxtLink
        :to="localePath('/')"
        class="font-serif text-lg font-medium tracking-wide text-bronze transition-colors duration-200 hover:text-ivory"
      >
        {{ siteConfig.shortName }}
      </NuxtLink>

      <div class="flex items-center gap-1 sm:gap-4">
        <nav :aria-label="t('nav.primary')" class="hidden md:block">
          <ul class="flex items-center gap-6">
            <li v-for="item in navItems" :key="item.to">
              <NuxtLink
                :to="item.to"
                :aria-current="isCurrent(item.to) ? 'page' : undefined"
                class="text-sm transition-colors duration-200 hover:text-neutral-100"
                :class="
                  isCurrent(item.to)
                    ? 'text-neutral-100 underline decoration-crimson-500 decoration-2 underline-offset-8'
                    : 'text-neutral-400'
                "
              >
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <UDropdownMenu :items="localeItems">
          <UButton icon="i-lucide-languages" color="neutral" variant="ghost" square>
            <span class="sr-only">{{ t('locale.switch') }}</span>
          </UButton>
        </UDropdownMenu>

        <UDropdownMenu :items="menuItems" class="md:hidden">
          <UButton icon="i-lucide-menu" color="neutral" variant="ghost" square class="md:hidden">
            <span class="sr-only">{{ t('nav.menu') }}</span>
          </UButton>
        </UDropdownMenu>
      </div>
    </UContainer>
  </header>
</template>
