import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rollupOptions: {
      // Two apps: Dayloop at the root, Week at a Glance in /week/.
      input: {
        main: resolve(__dirname, 'index.html'),
        week: resolve(__dirname, 'week/index.html'),
      },
    },
  },
})
