import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative base so the built app works when opened from any sub-path
  // (e.g. GitHub Pages project sites or a static file server).
  base: './',
})
