import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Three.js is the only chunk above 500 kB. It is lazy-loaded after first paint.
    chunkSizeWarningLimit: 750,
  },
})
