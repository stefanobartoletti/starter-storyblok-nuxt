<template>
  <article v-editable="block" class="container-page py-16 md:py-24">
    <header class="max-w-4xl">
      <time :datetime="block.published_at" class="text-sm text-muted">{{ useFormatDate(block.published_at) }}</time>
      <h1 class="mt-4 font-display text-[clamp(2.75rem,7vw,6rem)] leading-display tracking-display text-balance">
        {{ block.title }}
      </h1>
      <p v-if="block.summary" class="mt-6 max-w-2xl font-serif text-xl leading-relaxed text-muted md:text-2xl md:leading-relaxed">
        {{ block.summary }}
      </p>
    </header>

    <NuxtImg
      v-if="block.cover_image?.filename"
      :src="block.cover_image.filename"
      :alt="block.cover_image.alt || ''"
      width="1600"
      class="mt-12 aspect-video w-full rounded object-cover md:mt-16"
    />

    <div class="mt-12 md:mt-16 md:grid md:grid-cols-12">
      <div class="prose-editorial prose prose-lg max-w-[65ch] md:col-span-8 md:col-start-5">
        <StoryblokRichText :document="block.content" :components="richtextComponents" />
      </div>
    </div>
  </article>
</template>

<script lang="ts" setup>
const props = defineProps<{
  block: Content<'blog-post'>
}>()

useSeoMeta({
  title: () => props.block.seo_title || props.block.title,
  description: () => props.block.seo_description || props.block.summary,
  ogImage: () => props.block.seo_image?.filename || props.block.cover_image?.filename || undefined,
  ogType: 'article',
})
</script>
