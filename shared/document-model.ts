/**
 * Shapes the flat block list of a document (`shared/document-blocks.ts`) into what the page needs:
 * a header (name, headline, contact details, links) and sections made of entries.
 *
 * The page and the PDF read the same Markdown, so this only reorganises what is already there —
 * nothing here may depend on a heading's wording, because the documents exist in several languages.
 */
import type { DocumentBlock, InlineRun } from './document-blocks'

export interface DocumentEntry {
  /** `### Role — Company`, as plain text. */
  title: string
  /** Everything under the heading: date, bullets, details and prose. */
  blocks: DocumentBlock[]
}

export interface DocumentSection {
  /** `## Experience`, as plain text. */
  title: string
  /** Blocks that sit directly under the heading, before the first entry. */
  lead: DocumentBlock[]
  entries: DocumentEntry[]
}

export interface DocumentModel {
  name?: string
  headline?: InlineRun[]
  /** Items of the contact line, split on `·` — location, phone, email. */
  contact: InlineRun[][]
  /** Items of the line made only of links — portfolio, GitHub, LinkedIn. */
  links: InlineRun[][]
  /** Blocks between the header and the first section — the body of a letter. */
  intro: DocumentBlock[]
  sections: DocumentSection[]
}

export function plainText(runs: InlineRun[]): string {
  return runs.map((run) => run.text).join('')
}

/** Splits styled runs on a separator, keeping the emphasis and links of each side intact. */
export function splitRuns(runs: InlineRun[], separator = '·'): InlineRun[][] {
  const items: InlineRun[][] = [[]]

  for (const run of runs) {
    const parts = run.text.split(separator)

    parts.forEach((part, index) => {
      if (index > 0) items.push([])
      items.at(-1)?.push({ ...run, text: part })
    })
  }

  return items
    .map((item) => {
      const kept = item.filter((run) => run.text.trim().length > 0)
      const first = kept.at(0)
      const last = kept.at(-1)

      if (first) first.text = first.text.replace(/^\s+/, '')
      if (last) last.text = last.text.replace(/\s+$/, '')

      return kept
    })
    .filter((item) => item.length > 0)
}

/** Splits `Go, Vue (Pinia, Vite), Nuxt` on the commas that are not inside parentheses. */
export function splitList(text: string): string[] {
  const items: string[] = []
  let depth = 0
  let current = ''

  for (const char of text) {
    if (char === '(') depth += 1
    if (char === ')') depth = Math.max(0, depth - 1)

    if (char === ',' && depth === 0) {
      items.push(current)
      current = ''
    } else {
      current += char
    }
  }

  items.push(current)

  return items.map((item) => item.trim()).filter(Boolean)
}

/** Splits `Role — Company` on its last dash, so a role that contains one stays whole. */
export function splitTitle(title: string): { role: string; organisation?: string } {
  const index = title.lastIndexOf(' — ')

  if (index === -1) return { role: title }

  return { role: title.slice(0, index).trim(), organisation: title.slice(index + 3).trim() }
}

function hasLink(block: DocumentBlock): boolean {
  return block.runs.some((run) => run.href)
}

function isLinkLine(items: InlineRun[][]): boolean {
  return items.every(
    (item) => item.length === 1 && item[0]?.href && !item[0].href.startsWith('mailto:'),
  )
}

export function buildDocumentModel(blocks: DocumentBlock[]): DocumentModel {
  const model: DocumentModel = { contact: [], links: [], intro: [], sections: [] }
  let cursor = 0

  if (blocks[cursor]?.type === 'title') {
    model.name = plainText(blocks[cursor]?.runs ?? [])
    cursor += 1
  }

  if (blocks[cursor]?.type === 'lede') {
    model.headline = blocks[cursor]?.runs
    cursor += 1
  }

  // The header ends at the first paragraph without a link: contact details always carry one.
  while (blocks[cursor]?.type === 'paragraph' && hasLink(blocks[cursor] as DocumentBlock)) {
    const items = splitRuns(blocks[cursor]?.runs ?? [])

    if (isLinkLine(items)) model.links = items
    else model.contact = items

    cursor += 1
  }

  let section: DocumentSection | undefined
  let entry: DocumentEntry | undefined

  for (const block of blocks.slice(cursor)) {
    if (block.type === 'section') {
      section = { title: plainText(block.runs), lead: [], entries: [] }
      entry = undefined
      model.sections.push(section)
    } else if (!section) {
      model.intro.push(block)
    } else if (block.type === 'entry') {
      entry = { title: plainText(block.runs), blocks: [] }
      section.entries.push(entry)
    } else if (entry) {
      entry.blocks.push(block)
    } else {
      section.lead.push(block)
    }
  }

  return model
}
