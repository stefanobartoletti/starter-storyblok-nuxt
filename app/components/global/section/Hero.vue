<template>
  <section v-editable="block" class="border-b border-line last:border-b-0">
    <div class="container-page pt-20 pb-16 md:pt-32 md:pb-24">
      <h1 class="max-w-[14ch] font-display text-[clamp(3.25rem,9.5vw,8rem)] leading-display tracking-display text-balance">
        {{ block.title }}
      </h1>
      <p v-if="block.text" class="mt-8 max-w-2xl font-serif text-xl leading-relaxed text-muted md:text-2xl md:leading-relaxed">
        {{ block.text }}
      </p>
      <div v-if="block.buttons?.length" class="mt-10 flex flex-wrap gap-3">
        <ButtonLink v-for="button in block.buttons" :key="button._uid" :button="button" />
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
defineProps<{
  block: Content<'section-hero'>
}>()
</script>
