import { describe, expect, it } from 'vitest'
import { toDocumentBlocks } from '#shared/document-blocks'
import type { MinimarkTree } from '#shared/document-blocks'
import { buildDocumentModel, splitList, splitRuns, splitTitle } from '#shared/document-model'

const tree: MinimarkTree = {
  value: [
    ['h1', {}, 'Gabriel Santos Cardoso'],
    ['p', {}, ['strong', {}, 'Software Engineer']],
    [
      'p',
      {},
      'Barcarena · +55 91 99213-0338 · ',
      ['a', { href: 'mailto:me@example.com' }, 'me@example.com'],
    ],
    [
      'p',
      {},
      ['a', { href: 'https://example.com' }, 'Portfolio'],
      ' · ',
      ['a', { href: 'https://github.com/x' }, 'GitHub'],
    ],
    ['p', {}, 'Dear hiring manager,'],
    ['h2', {}, 'Skills'],
    ['p', {}, ['strong', {}, 'Languages:'], ' Go, Java (17, 23), Rust'],
    ['h2', {}, 'Experience'],
    ['h3', {}, 'Engineer — Acme'],
    ['p', {}, ['em', {}, 'Aug 2025 – Present']],
    ['ul', {}, ['li', {}, 'Built things.']],
  ],
}

describe('buildDocumentModel', () => {
  const model = buildDocumentModel(toDocumentBlocks(tree))

  it('reads the header: name, headline, contact items and links', () => {
    expect(model.name).toBe('Gabriel Santos Cardoso')
    expect(model.headline?.[0]?.text).toBe('Software Engineer')
    expect(model.contact.map((item) => item.map((run) => run.text).join(''))).toEqual([
      'Barcarena',
      '+55 91 99213-0338',
      'me@example.com',
    ])
    expect(model.links.map((item) => item[0]?.text)).toEqual(['Portfolio', 'GitHub'])
  })

  it('keeps what sits between the header and the first section as the intro', () => {
    expect(model.intro).toHaveLength(1)
    expect(model.intro[0]?.runs[0]?.text).toBe('Dear hiring manager,')
  })

  it('groups blocks into sections and entries', () => {
    expect(model.sections.map((section) => section.title)).toEqual(['Skills', 'Experience'])
    expect(model.sections[0]?.lead[0]?.type).toBe('detail')
    expect(model.sections[1]?.entries[0]?.title).toBe('Engineer — Acme')
    expect(model.sections[1]?.entries[0]?.blocks.map((block) => block.type)).toEqual([
      'meta',
      'bullet',
    ])
  })
})

describe('splitRuns', () => {
  it('splits on the separator and keeps links on their own side', () => {
    const items = splitRuns([{ text: 'a · ' }, { text: 'b', href: 'https://b.test' }])

    expect(items).toEqual([[{ text: 'a' }], [{ text: 'b', href: 'https://b.test' }]])
  })
})

describe('splitList', () => {
  it('does not split on commas inside parentheses', () => {
    expect(splitList('Go, testing (Jest, Pest), Rust')).toEqual([
      'Go',
      'testing (Jest, Pest)',
      'Rust',
    ])
  })
})

describe('splitTitle', () => {
  it('splits role and organisation on the last dash', () => {
    expect(splitTitle('Developer — Back — Acme')).toEqual({
      role: 'Developer — Back',
      organisation: 'Acme',
    })
    expect(splitTitle('Just a role')).toEqual({ role: 'Just a role' })
  })
})
