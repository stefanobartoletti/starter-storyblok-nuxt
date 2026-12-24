import type { ContentApiClient } from '@storyblok/vue'
import type { Blocks } from '../../cms/src/schemaTypes'

// Types the stories returned by `useAsyncStoryblok` and `useStoryblokClient` from the CMS schema
declare module '@storyblok/vue' {
  interface Register {
    /** Blocks, field plugins, inlineRelations, throwOnError, inlineLinks */
    client: ContentApiClient<Blocks, Record<never, never>, true, false, true>
  }
}
