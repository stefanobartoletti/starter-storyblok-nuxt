import type { BlockContent } from '@storyblok/schema'
import type { StoryblokBlockData } from '@storyblok/vue'
import type { Blocks } from '../../cms/src/schemaTypes'

/** Delivered content of a block, derived from the schema. */
export type Content<N extends Blocks['name']> = BlockContent<
  Extract<Blocks, { name: N }>,
  Blocks
>

/** A story from a list query. */
export interface Story<T> {
  uuid: string
  name: string
  slug: string
  full_slug: string
  content: T
}

/** Type-only cast for `<StoryblokBlock>` (see README). */
export function asBlock(content: unknown): StoryblokBlockData {
  return content as StoryblokBlockData
}
