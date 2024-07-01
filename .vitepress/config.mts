import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "NQTR - Navigation Quest Time Routine System",
  description: "NQTR - A complete system introducing the concepts of location, time and event, producing the framework of a not-quite-point-and-click adventure game.",

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Guide', link: '/start/getting-started' },
      { text: 'Advanced topics', link: '/advanced/graphic-item-interface' },
    ],

    sidebar: {
      '/start/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Why NQTR?', link: '/start/why' },
            { text: 'Getting Started', link: '/start/getting-started' },
          ]
        },
        {
          text: 'First steps',
          items: [
            { text: 'Time Management', link: '/start/time-management' },
            { text: 'Navigation', link: '/start/navigation' },
            { text: 'Activity', link: '/start/activity' },
          ]
        }
      ],
      '/advanced/': [
        {
          text: 'Advanced topics',
          items: [
            { text: 'GraphicItemInterface', link: '/advanced/graphic-item-interface' },
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/DRincs-Productions/nqtr-pixi-vn' }
    ],

    search: {
      provider: 'local',
      options: {
        detailedView: true,
      }
    }
  },

  srcExclude: ['**/Home.md']
})
