/** The settings story, fetched once per request. */
export async function useSettings() {
  const storyblokClient = useStoryblokClient()
  const version = useStoryblokVersion()

  const { data: settings } = await useAsyncData('site-settings', async () => {
    const { data } = await storyblokClient.stories.get(SETTINGS_SLUG, {
      query: { version },
      throwOnError: true,
    })
    return data.story.content as Content<'settings'>
  }, { default: () => null })

  return { settings }
}
