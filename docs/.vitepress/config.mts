import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "DooballAPI",
  description: "Documentation for DooballAPI",
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'API Reference', link: '/api/public-data' }
    ],

    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Getting Started', link: '/guide/getting-started' },
          { text: 'Authentication', link: '/api/authentication' }
        ]
      },
      {
        text: 'API Reference',
        items: [
          { text: 'Streaming API', link: '/api/streaming' },
          { text: 'Public Data APIs', link: '/api/public-data' }
        ]
      }
    ],

    socialLinks: []
  }
})
