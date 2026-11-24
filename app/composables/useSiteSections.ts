import type { Collections } from '@nuxt/content'
import { DEFAULT_LOCALE, getCollectionName } from '#shared/utils'
import type { CollectionBase, SupportedLocale } from '#shared/utils'

/** Sections that exist only once they have content: the lab, `/now` and `/uses`. */
const OPTIONAL_SECTIONS = ['lab', 'now', 'uses'] as const satisfies readonly CollectionBase[]

export type OptionalSection = (typeof OPTIONAL_SECTIONS)[number]

/**
 * Which optional sections have content in the current locale (or in English, which every
 * locale falls back to). Navigation hides the rest, so nobody lands on an empty page.
 *
 * Header and footer share the result through the `useAsyncData` key.
 */
export function useSiteSections() {
  const { locale } = useI18n()

  const { data } = useAsyncData(
    `site-sections-${locale.value}`,
    async () => {
      const entries = await Promise.all(
        OPTIONAL_SECTIONS.map(async (section) => {
          const own = getCollectionName(section, locale.value as SupportedLocale)
          const fallback = getCollectionName(section, DEFAULT_LOCALE)

          let count = await queryCollection(own as keyof Collections).count()
          if (count === 0 && own !== fallback) {
            count = await queryCollection(fallback as keyof Collections).count()
          }

          return [section, count > 0] as const
        }),
      )

      return Object.fromEntries(entries) as Record<OptionalSection, boolean>
    },
    { watch: [locale], default: () => ({ lab: false, now: false, uses: false }) },
  )

  return data
}
