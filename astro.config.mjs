import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://nhyo.github.io',
  output: 'static',
  build: { inlineStylesheets: 'always', format: 'directory' },
  devToolbar: { enabled: false }
})
