import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5180 },
  // three.js, R3F, drei and post-processing (~470 kB gzip) sit in a lazy chunk
  // loaded after first paint, so the large-chunk warning doesn't apply to the
  // initial page load (~140 kB gzip).
  build: { chunkSizeWarningLimit: 1600 },
})
