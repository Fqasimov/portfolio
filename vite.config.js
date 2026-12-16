import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Relative base: works at https://fqasimov.github.io/portfolio/ and locally.
export default defineConfig({
  base: './',
  plugins: [vue()],
  build: { assetsInlineLimit: 0 },
})
