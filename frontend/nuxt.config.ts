// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  // Add this section to enable the styling
  modules: [
    '@nuxtjs/tailwindcss'
  ]
})