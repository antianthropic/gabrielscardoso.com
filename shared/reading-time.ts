import type { MinimarkNode, MinimarkTree } from './document-blocks'

/** A steady reading pace for technical prose; code and dense paragraphs slow everyone down. */
export const WORDS_PER_MINUTE = 200

function collectText(node: MinimarkNode, parts: string[]): void {
  if (typeof node === 'string') {
    parts.push(node)
    return
  }

  // [tag, props, ...children] — the props object never holds readable text.
  const [, , ...children] = node
  for (const child of children) collectText(child, parts)
}

/** Counts the words in a minimark tree, the body format @nuxt/content v3 stores and returns. */
export function countWords(body: MinimarkTree | null | undefined): number {
  if (!body?.value?.length) return 0

  const parts: string[] = []
  for (const node of body.value) collectText(node, parts)

  return parts.join(' ').split(/\s+/).filter(Boolean).length
}

/** Estimated reading time in whole minutes, at least one for any non-empty text. */
export function readingTimeMinutes(
  body: MinimarkTree | null | undefined,
  wordsPerMinute = WORDS_PER_MINUTE,
): number {
  const words = countWords(body)
  return words === 0 ? 0 : Math.max(1, Math.round(words / wordsPerMinute))
}

/** Whether a page has any body content at all, e.g. a project without a written case study. */
export function hasBody(body: MinimarkTree | null | undefined): boolean {
  return Boolean(body?.value?.length)
}
