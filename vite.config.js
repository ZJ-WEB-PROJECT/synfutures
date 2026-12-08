import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { copyFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import { platformNamePlugin } from './scripts/platformNamePlugin.mjs'

/** Copy index.html into known history routes so bare paths like /guide work before nginx try_files is set. */
function spaFallbackHtml(routes = ['guide', 'docs', 'about-us', 'tech', 'apps', 'news']) {
  return {
    name: 'spa-fallback-html',
    closeBundle() {
      const dist = join(dirname(fileURLToPath(import.meta.url)), 'dist')
      const source = join(dist, 'index.html')
      for (const route of routes) {
        const target = join(dist, route, 'index.html')
        mkdirSync(dirname(target), { recursive: true })
        copyFileSync(source, target)
      }
    },
  }
}

export default defineConfig({
  plugins: [platformNamePlugin(), vue(), spaFallbackHtml()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
    host: true,
    proxy: {
      '/api': {
        target: 'https://hy.bbhyperliquid.cam',
        changeOrigin: true,
        secure: true,
      },
    },
  },
})
