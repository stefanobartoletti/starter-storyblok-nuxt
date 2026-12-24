<template>
  <div v-editable="block">
    <StoryblokBlock
      v-for="section in block.sections || []"
      :key="section._uid"
      :block="asBlock(section)"
    />
  </div>
</template>

<script lang="ts" setup>
const props = defineProps<{
  block: Content<'page'>
}>()

useSeoMeta({
  title: () => props.block.seo_title || undefined,
  description: () => props.block.seo_description || undefined,
  ogImage: () => props.block.seo_image?.filename || undefined,
})
</script>
