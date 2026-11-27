import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Portfolio Development Documentation, Research and Planning',
  description: 'Career research, brand strategy, and portfolio planning for IS218.',
  base: '/IS218-003-Review-1-Plan-Portfolio/',
  rewrites: {
    'project_record.md': 'project-record.md'
  },
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      {
        text: 'Documentation',
        items: [
          { text: 'Step 1: Target Direction', link: '/docs/target-direction' },
          { text: 'Step 2: Reader Persona & Promise', link: '/docs/reader-promise' },
          { text: 'Step 3: Brand & Design', link: '/docs/brand-design' },
          { text: 'Step 4: Specifications', link: '/docs/user-stories' }
        ]
      },
      {
        text: 'Resources',
        items: [
          { text: 'Project Record', link: '/project-record' },
          { text: 'Live Integrated Portfolio', link: 'https://shreek3724.github.io/IS218IntegratedPortfolio/' },
          { text: 'Integrated Portfolio Repository', link: 'https://github.com/shreek3724/IS218IntegratedPortfolio' }
        ]
      }
    ],
    sidebar: [
      {
        text: 'Home',
        link: '/'
      },
      {
        text: 'Documentation',
        items: [
          { text: 'Step 1: Target Direction', link: '/docs/target-direction' },
          { text: 'Step 2: Reader Persona & Promise', link: '/docs/reader-promise' },
          { text: 'Step 3: Brand & Design', link: '/docs/brand-design' },
          { text: 'Step 4: Specifications', link: '/docs/user-stories' }
        ]
      },
      {
        text: 'Resources',
        items: [
          {
            text: 'Project Record',
            link: '/project-record',
            items: [
              { text: 'Integrated Portfolio', link: '/project-record#integrated-portfolio' },
              { text: 'Original Portfolio Planning', link: '/project-record#issues-links-record' },
              { text: 'Portfolio First Slice', link: '/project-record#portfolio-first-slice-issues-links-record' }
            ]
          },
          { text: 'Live Integrated Portfolio', link: 'https://shreek3724.github.io/IS218IntegratedPortfolio/' },
          { text: 'Integrated Portfolio Repository', link: 'https://github.com/shreek3724/IS218IntegratedPortfolio' },
          { text: 'Creative Game Planning, Research & Documentation', link: 'https://shreek3724.github.io/IS218-Review-1-Plan-Creative-Game/', target: '_blank', rel: 'noopener noreferrer' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/shreek3724/IS218-003-Review-1-Plan-Portfolio' }
    ],
    footer: {
      message: 'IS218-003 — Review 1 — Plan — Portfolio',
      copyright: 'Built with VitePress'
    }
  }
})
