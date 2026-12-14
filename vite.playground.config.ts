import tailwindcss from '@tailwindcss/postcss'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  root: resolve(import.meta.dirname, 'playground'),
  base: './',
  css: {
    postcss: {
      plugins: [tailwindcss()],
    },
  },
  esbuild: {
    jsx: 'automatic',
  },
  resolve: {
    alias: {
      'my-liquid-glass-ui/style.css': resolve(import.meta.dirname, 'src/styles/index.css'),
      'my-liquid-glass-ui': resolve(import.meta.dirname, 'src/index.ts'),
    },
  },
  server: {
    port: 5180,
    open: false,
  },
  build: {
    outDir: resolve(import.meta.dirname, 'playground-dist'),
    emptyOutDir: true,
  },
})
