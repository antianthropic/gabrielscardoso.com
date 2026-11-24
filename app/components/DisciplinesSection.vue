<script setup lang="ts">
defineProps<{
  disciplines: Array<{
    title: string
    description: string
    stack: string[]
  }>
}>()

const { t } = useI18n()
</script>

<template>
  <section class="py-20" aria-labelledby="expertise-heading">
    <UContainer>
      <SectionHeading
        id="expertise-heading"
        index="01"
        :label="t('home.expertise.label')"
        :title="t('home.expertise.title')"
      />

      <!--
        Each cell draws its own right and bottom edge and the grid draws the top and left, so the
        lines stay right with any number of disciplines (no background shows through empty cells).
      -->
      <div class="grid border-t border-l border-neutral-800 md:grid-cols-3">
        <article
          v-for="discipline in disciplines"
          :key="discipline.title"
          class="flex flex-col border-r border-b border-neutral-800 p-6 md:p-8"
        >
          <h3 class="font-serif text-2xl font-medium text-neutral-100">
            {{ discipline.title }}
          </h3>
          <p class="mt-3 flex-1 text-sm leading-6 text-neutral-300">
            {{ discipline.description }}
          </p>
          <p v-if="discipline.stack.length" class="meta mt-6">
            {{ discipline.stack.join(' · ') }}
          </p>
        </article>
      </div>
    </UContainer>
  </section>
</template>
