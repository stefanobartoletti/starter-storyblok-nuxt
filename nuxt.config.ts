// https://nuxt.com/docs/api/configuration/nuxt-config
import type { ContentApiClientConfig } from '@storyblok/vue'
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/image',
    '@storyblok/nuxt',
  ],

  css: ['~/assets/css/main.css'],

  // Families come from `main.css`; this only picks the faces to download and self-host
  fonts: {
    families: [
      {
        name: 'Archivo',
        weights: ['400 800'],
      },
      {
        name: 'Source Serif 4',
        weights: [400, 600],
        styles: ['normal', 'italic'],
      },
    ],
  },

  storyblok: {
    clientOptions: {
      accessToken: process.env.STORYBLOK_DELIVERY_API_TOKEN,
      region: (process.env.STORYBLOK_REGION || 'eu') as ContentApiClientConfig['region'],
    },
    // Blocks are registered from `app/components/global/` instead (see README)
    componentsDir: '',
  },

  runtimeConfig: {
    public: {
      // 'draft' | 'published', passed on every request
      storyblokVersion: process.env.STORYBLOK_VERSION || 'published',
    },
  },

  image: {
    provider: 'storyblok',
    storyblok: {
      baseURL: 'https://a.storyblok.com',
    },
  },

  // Extended by eslint.config.mjs
  eslint: {
    config: {
      standalone: false,
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },

  // HTTPS for the Visual Editor: run `pnpm mkcert` once
  devServer: {
    https: {
      key: './certs/localhost-key.pem',
      cert: './certs/localhost.pem',
    },
  },

  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
})
