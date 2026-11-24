import { z } from 'zod'

export const employmentTypeSchema = z.enum([
  'full_time',
  'part_time',
  'self_employed',
  'freelance',
  'contract',
  'indirect_contract',
  'internship',
  'apprenticeship',
  'volunteer',
])

export const causeTypeSchema = z.enum([
  'animal_welfare',
  'arts_and_culture',
  'children',
  'civil_rights',
  'economic_empowerment',
  'education',
  'environment',
  'health',
  'human_rights',
  'politics',
  'poverty_alleviation',
  'science_and_technology',
  'social_services',
  'veterans',
  'other',
])

/** Editorial sections of the blog. Labels live in `i18n/locales/*.json` under `blog.categories`. */
export const blogCategorySchema = z.enum([
  'engineering',
  'architecture',
  'blockchain',
  'essays',
  'notes',
])

export type BlogCategory = z.infer<typeof blogCategorySchema>

export const blogCategories = blogCategorySchema.options

/** Where an experiment in the lab stands. Labels live under `lab.status`. */
export const labStatusSchema = z.enum(['exploring', 'prototype', 'shelved'])

/**
 * A list of short strings that Nuxt Studio may also save as one comma- or newline-separated
 * string. Both shapes end up as a clean array.
 */
export const stringListSchema = z.preprocess((value) => {
  if (value == null || value === '') return []
  if (Array.isArray(value)) return value
  if (typeof value === 'string') {
    return value
      .split(/[,\n]/)
      .map((item) => item.trim())
      .filter(Boolean)
  }
  return []
}, z.array(z.string()))

/**
 * Only localised copy lives here. Names, links, avatar and donation addresses are
 * defined once in `shared/site.config.ts`.
 */
export const profileSchema = z.object({
  /** One line under the hero statement: the conceptual axis of the site. */
  headline: z.string(),
  /** The hero statement: what kind of engineer this is, in one sentence. */
  statement: z.string().optional(),
  location: z.string(),
  biography: z.string(),
  /** The disciplines shown under "What I build" on the home page. */
  disciplines: z
    .array(
      z.object({
        title: z.string(),
        description: z.string(),
        stack: stringListSchema,
      }),
    )
    .optional(),
  /** Engineering principles shown on the about page. */
  principles: z
    .array(
      z.object({
        title: z.string(),
        body: z.string(),
      }),
    )
    .optional(),
  translated: z.boolean().optional(),
})

export const projectSchema = z.object({
  title: z.string(),
  association: z.string(),
  /** One or two sentences: what the system is and why it mattered. */
  summary: z.string().optional(),
  /** What you did on the project, e.g. "Blockchain engineer". */
  role: z.string().optional(),
  /** Technologies actually used, in order of importance. */
  stack: stringListSchema.optional(),
  link: z.string().url().optional(),
  image: z.string().optional(),
  startDate: z.string(),
  endDate: z.string().optional(),
  featured: z.boolean().optional(),
  /** Position among featured projects; lower comes first. */
  order: z.number().optional(),
  translated: z.boolean().optional(),
})

export const experienceSchema = z.object({
  title: z.string(),
  company: z.string(),
  employmentType: employmentTypeSchema,
  location: z.string(),
  description: z.string(),
  startDate: z.string(),
  endDate: z.string().optional(),
  translated: z.boolean().optional(),
})

export const educationSchema = z.object({
  degree: z.string(),
  course: z.string(),
  fieldOfStudy: z.string().optional(),
  school: z.string(),
  description: z.string(),
  startDate: z.string(),
  endDate: z.string().optional(),
  translated: z.boolean().optional(),
})

/**
 * A tier of the technical stack: primary expertise, production experience or what is being
 * explored. Tiers separate specialisation from breadth instead of listing everything as equal.
 */
export const skillSchema = z.object({
  name: z.string(),
  description: z.string().optional(),
  /** Position on the page; lower comes first. */
  order: z.number().optional(),
  items: stringListSchema,
  translated: z.boolean().optional(),
})

export const volunteeringSchema = z.object({
  role: z.string(),
  organisation: z.string(),
  cause: causeTypeSchema,
  description: z.string(),
  startDate: z.string(),
  endDate: z.string().optional(),
  translated: z.boolean().optional(),
})

export const blogSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.string(),
  category: blogCategorySchema.optional(),
  translated: z.boolean().optional(),
})

export const labSchema = z.object({
  title: z.string(),
  description: z.string(),
  /** `YYYY-MM-DD`, quoted. Listings are sorted by this field, newest first. */
  date: z.string(),
  status: labStatusSchema,
  stack: stringListSchema.optional(),
  repository: z.string().url().optional(),
  translated: z.boolean().optional(),
})

/**
 * Standalone documents (CV today, cover letter tomorrow): the Markdown body *is* the
 * document, so the page renders it as-is instead of composing a layout around fields.
 *
 * Declaring `rawbody` makes @nuxt/content store the untouched Markdown source alongside
 * the parsed tree, which is what the "download as Markdown" button hands over.
 */
export const documentSchema = z.object({
  title: z.string(),
  description: z.string(),
  /** `YYYY-MM`, quoted — shown as "Updated Aug 2026". */
  updatedAt: z.string(),
  rawbody: z.string().optional(),
  translated: z.boolean().optional(),
})

/** Single-page notes such as `/now` and `/uses`: a Markdown body and when it was last true. */
export const notePageSchema = z.object({
  title: z.string(),
  description: z.string(),
  /** `YYYY-MM`, quoted — shown as "Updated Nov 2026". */
  updatedAt: z.string(),
  translated: z.boolean().optional(),
})
