import { describe, expect, it } from 'vitest'
import { countWords, hasBody, readingTimeMinutes } from '#shared/reading-time'
import type { MinimarkTree } from '#shared/document-blocks'

const body: MinimarkTree = {
  value: [
    ['h2', { id: 'intro' }, 'Two words'],
    ['p', {}, 'One ', ['strong', {}, 'bold'], ' sentence here.'],
    ['pre', { language: 'rust' }, ['code', {}, 'let x = 1;']],
  ],
}

describe('countWords', () => {
  it('counts the text of nested nodes and ignores their props', () => {
    // "Two words" + "One bold sentence here." + "let x = 1;"
    expect(countWords(body)).toBe(2 + 4 + 4)
  })

  it('returns zero for missing or empty bodies', () => {
    expect(countWords(undefined)).toBe(0)
    expect(countWords(null)).toBe(0)
    expect(countWords({ value: [] })).toBe(0)
  })
})

describe('readingTimeMinutes', () => {
  it('rounds to whole minutes and never shows zero for real text', () => {
    expect(readingTimeMinutes(body)).toBe(1)

    const long: MinimarkTree = { value: [['p', {}, Array(1000).fill('word').join(' ')]] }
    expect(readingTimeMinutes(long)).toBe(5)
    expect(readingTimeMinutes(long, 250)).toBe(4)
  })

  it('is zero for an empty body', () => {
    expect(readingTimeMinutes({ value: [] })).toBe(0)
  })
})

describe('hasBody', () => {
  it('tells a written case study from front matter only', () => {
    expect(hasBody(body)).toBe(true)
    expect(hasBody({ value: [] })).toBe(false)
    expect(hasBody(undefined)).toBe(false)
  })
})
