<script setup lang="ts">
/**
 * The stack in tiers — primary expertise, production experience, currently exploring — so that
 * breadth reads as breadth and does not dilute the specialisation.
 */
defineProps<{
  tiers: Array<{
    name: string
    description?: string
    items: string[]
  }>
}>()
</script>

<template>
  <dl class="divide-y divide-neutral-800 border-y border-neutral-800">
    <div
      v-for="(tier, index) in tiers"
      :key="tier.name"
      class="grid gap-3 py-6 md:grid-cols-[16rem_1fr] md:gap-8"
    >
      <dt>
        <p class="eyebrow" :class="index === 0 ? undefined : 'text-neutral-400'">
          {{ tier.name }}
        </p>
        <p v-if="tier.description" class="mt-2 text-sm text-neutral-400">
          {{ tier.description }}
        </p>
      </dt>
      <dd>
        <ul class="flex flex-wrap gap-2">
          <li
            v-for="item in tier.items"
            :key="item"
            class="rounded-sm border px-2.5 py-1 font-mono text-sm"
            :class="
              index === 0
                ? 'border-crimson-700/70 text-neutral-100'
                : 'border-neutral-800 text-neutral-300'
            "
          >
            {{ item }}
          </li>
        </ul>
      </dd>
    </div>
  </dl>
</template>
