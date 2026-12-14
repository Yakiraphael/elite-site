import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import path from 'node:path'

// Static brand site, deployed to GitHub Pages on elite-cic.com
export default defineConfig({
  base: process.env.SITE_BASE || '/',
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, 'src') } },
});
