<script setup lang="ts">
import type { DocumentBlock, InlineRun } from '#shared/document-blocks'
import { plainText, splitList, splitRuns, splitTitle } from '#shared/document-model'
import type { DocumentSection } from '#shared/document-model'

/**
 * The content of one CV section. The Markdown stays plain — bold labels, italic dates, `###`
 * entries — and the shape of each block decides how it is set, so a section reads the same
 * whatever language or heading it has:
 *
 * - `**Label:** a, b, c`           → a row of tags, like the stack tiers on the about page
 * - `**Role**, Place — *Dates.* …` → a dated line, with the dates set apart on the right
 * - `**A** — b · **C** — d`        → a short list of facts
 * - `### Role — Company`           → a full entry: role, company, dates, bullets and stack
 * - anything else                  → prose
 */
const props = defineProps<{ section: DocumentSection }>()

type Row =
  | { kind: 'tier'; label: string; items: string[] }
  | { kind: 'line'; head: InlineRun[]; date: string; body: InlineRun[] }
  | { kind: 'facts'; items: InlineRun[][] }
  | { kind: 'prose'; runs: InlineRun[] }
  | { kind: 'bullet'; runs: InlineRun[] }

interface Group {
  kind: Row['kind']
  rows: Row[]
}

function toLine(runs: InlineRun[]): Row | undefined {
  const at = runs.findIndex((run) => run.italic && !run.bold)
  if (at === -1) return undefined

  const head = runs.slice(0, at).map((run) => ({ ...run }))
  const last = head.at(-1)
  if (last) last.text = last.text.replace(/[\s,—–-]+$/, '')

  const body = runs.slice(at + 1).map((run) => ({ ...run }))
  const first = body.at(0)
  if (first) first.text = first.text.replace(/^[\s.]+/, '')

  const visibleHead = head.filter((run) => run.text)
  if (!visibleHead.length) return undefined

  return {
    kind: 'line',
    head: visibleHead,
    date: (runs[at]?.text ?? '').replace(/\.\s*$/, ''),
    body: body.filter((run) => run.text),
  }
}

function toRow(block: DocumentBlock): Row | undefined {
  if (block.type === 'detail') {
    return {
      kind: 'tier',
      label: (block.runs[0]?.text ?? '').replace(/:\s*$/, ''),
      items: splitList(plainText(block.runs.slice(1))),
    }
  }

  if (block.type === 'bullet') return { kind: 'bullet', runs: block.runs }
  if (block.type !== 'paragraph') return undefined

  const facts = splitRuns(block.runs)
  if (facts.length > 1 && facts.every((item) => item[0]?.bold))
    return { kind: 'facts', items: facts }

  return toLine(block.runs) ?? { kind: 'prose', runs: block.runs }
}

/** Neighbouring rows of the same kind share one container, so rules sit between them only. */
const groups = computed(() =>
  props.section.lead
    .map(toRow)
    .filter((row): row is Row => Boolean(row))
    .reduce<Group[]>((all, row) => {
      const last = all.at(-1)
      if (last?.kind === row.kind) last.rows.push(row)
      else all.push({ kind: row.kind, rows: [row] })
      return all
    }, []),
)

const entries = computed(() =>
  props.section.entries.map((entry) => {
    const { role, organisation } = splitTitle(entry.title)
    const stack = entry.blocks.find((block) => block.type === 'detail')

    return {
      role,
      organisation,
      date: plainText(entry.blocks.find((block) => block.type === 'meta')?.runs ?? []),
      prose: entry.blocks.filter((block) => block.type === 'paragraph'),
      bullets: entry.blocks.filter((block) => block.type === 'bullet'),
      stack: stack
        ? {
            label: (stack.runs[0]?.text ?? '').replace(/:\s*$/, ''),
            items: splitList(plainText(stack.runs.slice(1))),
          }
        : undefined,
    }
  }),
)
</script>

<template>
  <div class="min-w-0">
    <template v-for="(group, index) in groups" :key="index">
      <dl v-if="group.kind === 'tier'" class="divide-y divide-neutral-800">
        <div
          v-for="row in group.rows as Extract<Row, { kind: 'tier' }>[]"
          :key="row.label"
          class="grid gap-3 py-5 first:pt-0 md:grid-cols-[9rem_1fr] md:gap-8"
        >
          <dt class="eyebrow pt-1.5 text-neutral-400">{{ row.label }}</dt>
          <dd>
            <ul class="flex flex-wrap gap-2">
              <li
                v-for="item in row.items"
                :key="item"
                class="rounded-sm border border-neutral-800 px-2.5 py-1 font-mono text-sm text-neutral-300"
              >
                {{ item }}
              </li>
            </ul>
          </dd>
        </div>
      </dl>

      <ul v-else-if="group.kind === 'line'" class="divide-y divide-neutral-800">
        <li
          v-for="(row, rowIndex) in group.rows as Extract<Row, { kind: 'line' }>[]"
          :key="rowIndex"
          class="grid gap-x-8 gap-y-1 py-5 first:pt-0 md:grid-cols-[1fr_auto]"
        >
          <div>
            <p class="font-serif text-lg text-neutral-100">
              <DocumentRuns :runs="row.head" link-class="link-editorial" />
            </p>
            <p v-if="row.body.length" class="mt-2 max-w-2xl leading-7 text-neutral-300">
              <DocumentRuns :runs="row.body" />
            </p>
          </div>
          <p class="meta whitespace-nowrap md:pt-1.5 md:text-right">{{ row.date }}</p>
        </li>
      </ul>

      <div v-else-if="group.kind === 'facts'" class="space-y-3">
        <ul
          v-for="(row, rowIndex) in group.rows as Extract<Row, { kind: 'facts' }>[]"
          :key="rowIndex"
          class="flex flex-wrap gap-x-10 gap-y-3"
        >
          <li v-for="(item, itemIndex) in row.items" :key="itemIndex" class="text-neutral-300">
            <DocumentRuns :runs="item" />
          </li>
        </ul>
      </div>

      <ul
        v-else-if="group.kind === 'bullet'"
        class="max-w-2xl space-y-2 leading-7 text-neutral-300"
      >
        <li
          v-for="(row, rowIndex) in group.rows as Extract<Row, { kind: 'bullet' }>[]"
          :key="rowIndex"
          class="relative pl-5 before:absolute before:top-3.5 before:left-0 before:h-px before:w-2.5 before:bg-crimson-500"
        >
          <DocumentRuns :runs="row.runs" />
        </li>
      </ul>

      <div v-else class="max-w-2xl space-y-5">
        <p
          v-for="(row, rowIndex) in group.rows as Extract<Row, { kind: 'prose' }>[]"
          :key="rowIndex"
          class="font-serif text-xl leading-relaxed text-neutral-200"
        >
          <DocumentRuns :runs="row.runs" />
        </p>
      </div>
    </template>

    <ol v-if="entries.length" class="divide-y divide-neutral-800">
      <li v-for="(entry, index) in entries" :key="index">
        <article class="grid gap-x-8 gap-y-2 py-8 first:pt-0 md:grid-cols-[1fr_auto]">
          <div class="min-w-0">
            <h3 class="font-serif text-2xl font-medium text-neutral-100">{{ entry.role }}</h3>
            <p v-if="entry.organisation" class="mt-1 text-sm text-neutral-400">
              {{ entry.organisation }}
            </p>

            <div v-for="(block, i) in entry.prose" :key="i" class="mt-4 max-w-2xl">
              <p class="leading-7 text-neutral-300"><DocumentRuns :runs="block.runs" /></p>
            </div>

            <ul
              v-if="entry.bullets.length"
              class="mt-4 max-w-2xl space-y-2 leading-7 text-neutral-300"
            >
              <li
                v-for="(bullet, i) in entry.bullets"
                :key="i"
                class="relative pl-5 before:absolute before:top-3.5 before:left-0 before:h-px before:w-2.5 before:bg-crimson-500"
              >
                <DocumentRuns :runs="bullet.runs" />
              </li>
            </ul>

            <p v-if="entry.stack?.items.length" class="meta mt-5 max-w-2xl leading-6">
              <span class="mr-1 text-neutral-500">{{ entry.stack.label }}</span>
              {{ entry.stack.items.join(' · ') }}
            </p>
          </div>

          <p
            v-if="entry.date"
            class="meta whitespace-nowrap max-md:order-first md:pt-2 md:text-right"
          >
            {{ entry.date }}
          </p>
        </article>
      </li>
    </ol>
  </div>
</template>
