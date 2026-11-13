import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { resolve } from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        about: resolve(import.meta.dirname, 'about/index.html'),
        collections: resolve(import.meta.dirname, 'collections/index.html'),
        announcements: resolve(import.meta.dirname, 'announcements/index.html'),
        goldRate: resolve(import.meta.dirname, 'gold-rate/index.html'),
        blog: resolve(import.meta.dirname, 'blog/index.html'),
        hallmarkArticle: resolve(import.meta.dirname, 'blog/understanding-gold-hallmarks-huid/index.html'),
        diamondArticle: resolve(import.meta.dirname, 'blog/how-to-understand-diamond-4cs/index.html'),
        giftingArticle: resolve(import.meta.dirname, 'blog/choosing-jewellery-for-a-meaningful-gift/index.html'),
        contact: resolve(import.meta.dirname, 'contact/index.html'),
      },
    },
  },
})
