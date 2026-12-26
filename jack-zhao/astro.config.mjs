import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
  site: process.env.SITE_URL || 'https://unbelievable-9.github.io',
  base: process.env.SITE_BASE || '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
})
