// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: true,
  nitro: {
    preset: 'static'
  },

  modules: [
    '@nuxtjs/robots',
    '@nuxtjs/sitemap'
  ],

  site: {
    url: 'https://atim.ru',
    name: 'АТИМ'
  },

  robots: {
    groups: [
      {
        userAgent: '*',
        allow: '/'
      }
    ]
  },

  sitemap: {
    urls: [
      {
        loc: '/',
        lastmod: new Date().toISOString(),
        changefreq: 'monthly',
        priority: 1.0
      }
    ]
  },

  app: {
    head: {
      title: 'АТИМ — Разработка инженерного и корпоративного ПО',
      htmlAttrs: {
        lang: 'ru'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'АТИМ — разработка инженерного и корпоративного программного обеспечения для промышленности России. Плагины BIM/CAD, конвертеры данных, корпоративные решения. Звоните: +7 499 110 39 69'
        },
        {
          name: 'keywords',
          content: 'разработка ПО, инженерное программное обеспечение, корпоративное ПО, плагины BIM, плагины CAD, AutoCAD плагины, Revit плагины, конвертеры данных, IT для промышленности, цифровизация производства'
        },
        { name: 'author', content: 'АТИМ' },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'robots', content: 'index, follow' },
        { name: 'googlebot', content: 'index, follow' },
        { name: 'yandex', content: 'index, follow' },

        // Open Graph
        { property: 'og:title', content: 'АТИМ — Разработка инженерного и корпоративного ПО' },
        { property: 'og:description', content: 'Цифровые решения для проектирования, строительства и производства. Разработка под ключ для промышленности России.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://atim.ru' },
        { property: 'og:locale', content: 'ru_RU' },
        { property: 'og:site_name', content: 'АТИМ' },

        // Twitter Card
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'АТИМ — Разработка инженерного и корпоративного ПО' },
        { name: 'twitter:description', content: 'Цифровые решения для проектирования, строительства и производства' },

        // Geo
        { name: 'geo.region', content: 'RU' },
        { name: 'geo.placename', content: 'Москва, Россия' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'canonical', href: 'https://atim.ru' }
      ],
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            'name': 'АТИМ',
            'description': 'Разработка инженерного и корпоративного программного обеспечения для промышленности России',
            'url': 'https://atim.ru',
            'telephone': '+7 499 110 39 69',
            'address': {
              '@type': 'PostalAddress',
              'addressCountry': 'RU',
              'addressLocality': 'Москва'
            },
            'sameAs': []
          })
        },
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            'name': 'Разработка инженерного ПО',
            'description': 'Плагины BIM/CAD, конвертеры данных, корпоративные решения для промышленности',
            'provider': {
              '@type': 'Organization',
              'name': 'АТИМ'
            },
            'areaServed': {
              '@type': 'Country',
              'name': 'Россия'
            }
          })
        }
      ]
    }
  }
})
