// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxtjs/tailwindcss'
  ],
  typescript: {
    strict: true,
    typeCheck: true
  },
  runtimeConfig: {
    public: {
      // Base origin where Nginx serves HLS/DASH assets
      // Override via NUXT_PUBLIC_STREAM_BASE_URL (e.g. http://localhost or https://your.domain)
      streamBaseUrl: process.env.NUXT_PUBLIC_STREAM_BASE_URL || 'http://localhost'
    }
  },
  app: {
    head: {
      title: 'RedCat_Live',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'RedCat_Live - Watch live and past streams' }
      ]
    }
  },
  tailwindcss: {
    viewer: false
  }
})



