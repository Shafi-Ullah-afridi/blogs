export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  app: {
    head: {
      script: [
        {
          // Replace 'ca-pub-XXXXXXXXXXXXXXXX' with your actual Google AdSense Publisher ID
          // This script is required for Google to VERIFY and APPROVE your website
          src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX',
          async: true,
          crossorigin: 'anonymous'
        }
      ]
    }
  },
  modules: [
    '@nuxt/content',
    '@nuxtjs/tailwindcss',
    '@nuxt/image',
    '@nuxtjs/google-fonts',
    'nuxt-simple-sitemap'
  ],
  content: {
    highlight: {
      theme: 'github-light'
    }
  },
  googleFonts: {
    families: {
      Inter: [300, 400, 500, 600],
      Merriweather: [400, 700]
    }
  },
  site: {
    url: 'https://mediguide.example.com'
  },
  routeRules: {
    '/**': { prerender: true },
    '/admin/**': { prerender: false, ssr: false },
    '/api/admin/**': { prerender: false }
  }
})
