import { DEFAULT_LOCALE, getCollectionName } from '#shared/utils'
import type { SupportedLocale } from '#shared/utils'
import type { Collections } from '@nuxt/content'
import type { z } from 'zod'
import type {
  blogSchema,
  documentSchema,
  labSchema,
  notePageSchema,
  profileSchema,
  projectSchema,
  skillSchema,
} from '#shared/content-schemas'
import type { MinimarkTree } from '#shared/document-blocks'

/** Page collections also carry the parsed Markdown body and its table of contents. */
type PageFields = {
  path: string
  description?: string
  body?: MinimarkTree & { toc?: { links?: Array<{ id: string; text: string; depth: number }> } }
}

export type BlogPost = z.infer<typeof blogSchema> & PageFields
export type ProjectPage = z.infer<typeof projectSchema> & PageFields
export type LabEntry = z.infer<typeof labSchema> & PageFields
export type NotePage = z.infer<typeof notePageSchema> & PageFields
export type DocumentPage = z.infer<typeof documentSchema> & { path: string }
export type SkillTier = z.infer<typeof skillSchema>
export type Profile = z.infer<typeof profileSchema>

export async function useProfile(): Promise<Profile | null> {
  const { locale } = useI18n()
  const collection = getCollectionName('profile', locale.value as SupportedLocale)
  const fallback = getCollectionName('profile', DEFAULT_LOCALE)

  let profile = await queryCollection(collection as keyof Collections).first()

  if (!profile && collection !== fallback) {
    profile = await queryCollection(fallback as keyof Collections).first()
  }

  return profile as Profile | null
}

export async function useContentItems<T>(base: Parameters<typeof getCollectionName>[0]) {
  const { locale } = useI18n()
  const collection = getCollectionName(base, locale.value as SupportedLocale)
  const fallback = getCollectionName(base, DEFAULT_LOCALE)

  let items = (await queryCollection(collection as keyof Collections).all()) as T[]

  if (items.length === 0 && collection !== fallback) {
    items = (await queryCollection(fallback as keyof Collections).all()) as T[]
  }

  return items
}
