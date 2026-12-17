import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'en-US',
  title: 'LIT PRESS',
  description:
    'LIT PRESS is an independent publisher in Chapel Hill, Orange County, North Carolina — literary fiction, writing in translation, and books on computation.',
  base: '/',
  appearance: false,
  cleanUrls: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#0047ab' }],
    ['meta', { property: 'og:title', content: 'LIT PRESS — Chapel Hill, North Carolina' }],
    [
      'meta',
      {
        property: 'og:description',
        content:
          'Literary fiction, writing in translation, and books on computation. Chapel Hill, Orange County, North Carolina.'
      }
    ]
  ],
  themeConfig: {
    siteTitle: 'LIT PRESS',
    nav: [
      { text: 'Books', link: '/books/', activeMatch: '^/books' },
      { text: 'Literature', link: '/literature', activeMatch: '^/literature' },
      { text: 'About', link: '/about', activeMatch: '^/about' },
      { text: 'Leanpub', link: 'https://leanpub.com/u/zixi-li' }
    ],
    outline: { level: [2, 3], label: 'On this page' },
    docFooter: { prev: false, next: false },
    darkModeSwitchLabel: 'Appearance',
    lightModeSwitchTitle: 'Light',
    darkModeSwitchTitle: 'Dark',
    sidebarMenuLabel: 'Menu',
    returnToTopLabel: 'Return to top'
  }
})
