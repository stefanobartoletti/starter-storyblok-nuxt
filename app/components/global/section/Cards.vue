<template>
  <section v-editable="block" class="border-b border-line last:border-b-0">
    <div class="container-page grid gap-10 py-16 md:grid-cols-12 md:py-24">
      <h2 v-if="block.title" class="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-display tracking-display text-balance md:col-span-4">
        {{ block.title }}
      </h2>
      <!-- Three across, except for two or four cards, which pair up better -->
      <div
        class="grid gap-x-8 gap-y-12 sm:grid-cols-2 md:col-span-8 md:col-start-5"
        :class="{ 'lg:grid-cols-3': ![2, 4].includes(block.cards?.length ?? 0) }"
      >
        <FeatureCard v-for="card in block.cards" :key="card._uid" :card="card" />
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
defineProps<{
  block: Content<'section-cards'>
}>()
</script>
