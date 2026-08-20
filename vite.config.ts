import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base : laisser '/' pour Vercel et Netlify.
// Pour GitHub Pages sur https://<user>.github.io/<repo>/, mettre '/<repo>/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: { outDir: 'dist', assetsInlineLimit: 2048 },
})
