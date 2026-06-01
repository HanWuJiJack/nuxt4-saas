// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  // devtools: { enabled: false },
  runtimeConfig: {
    // 1. 私密配置：仅在服务端（Node.js）可用
    apiSecret: process.env.API_SECRET_KEY,

    // 2. 公开配置：服务端和客户端（浏览器）均可用
    public: {
      env: process.env.NUXT_PUBLIC_APP_ENV,
      apiBase: process.env.NUXT_PUBLIC_API_BASE,
      // siteName: process.env.NUXT_PUBLIC_APP_NAME
    }
  },
  modules: ['@pinia/nuxt', '@nuxt/image', '@vueuse/nuxt', '@nuxt/ui', '@nuxt/fonts', '@nuxtjs/robots', '@nuxt/content'],
  robots: {
    groups: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/xxx',
        ]
      }
    ],

    sitemap: 'https://your-domain.com/sitemap.xml'
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'zh-CN'
      },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',

      title: 'shun的小世界',

      meta: [
        // 基础 SEO
        { name: 'description', content: 'shun的小世界' },
        { name: 'keywords', content: 'Nuxt, SEO, Vue, SSR' },

        // Open Graph（社交分享）
        { property: 'og:title', content: 'shun的小世界' },
        { property: 'og:description', content: 'shun的小世界' },
        { property: 'og:image', content: '/shun.png' },
        { property: 'og:type', content: 'website' },

        // Twitter
        // { name: 'twitter:card', content: 'summary_large_image' }
      ],
      link: [
        {

          rel: 'stylesheet', href: "https://font.webcache.cn/google/css2?family=Ma+Shan+Zheng&family=Noto+Sans+SC:wght@100..900&display=swap"
        },
      ]
    }
  },
  css: ['~/assets/css/main.css'],
  // ui: {
  //   fonts: false
  // },
  fonts: {
    provider: "local",
  },
  nitro: {
    routeRules: {
      '/proxy/**': {
        proxy: `${process.env.NUXT_PUBLIC_API_BASE}/api/**`  // 注意保留 '/**'
      }
    }
  },
  vite: {
    optimizeDeps: {
      include: [
        'lodash-es', 'vue-gtag-next', 'zod',
        '@nuxtjs/mdc > remark-gfm',
        '@nuxtjs/mdc > remark-emoji',
        '@nuxtjs/mdc > remark-mdc',
        '@nuxtjs/mdc > remark-rehype',
        '@nuxtjs/mdc > rehype-raw',
        '@nuxtjs/mdc > parse5',
        '@nuxtjs/mdc > unist-util-visit',
        '@nuxtjs/mdc > unified',
        '@nuxtjs/mdc > debug',
        '@nuxtjs/mdc > extend',
      ]
    }
  }

})

console.log('API_BASE:', process.env.NUXT_PUBLIC_API_BASE)