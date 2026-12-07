import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { platformNamePlugin } from '../../scripts/platformNamePlugin.mjs'

export default defineConfig({
  plugins: [platformNamePlugin(), vue()],
  base: './',
  build: { cssCodeSplit: false },
})
