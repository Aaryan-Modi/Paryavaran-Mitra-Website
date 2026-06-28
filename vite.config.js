import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],

  build: {
    // Raise the warning threshold slightly so the large vendor chunk
    // (React + GSAP) doesn't generate a false alarm. Actual page chunks
    // are now code-split and will be well under 500 KB each.
    chunkSizeWarningLimit: 600,

    rollupOptions: {
      output: {
        manualChunks: {
          // Core React runtime — loaded on every page, cache-busted rarely
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],

          // Animation library — large but shared across many pages
          'vendor-gsap': ['gsap'],

          // Supabase client — only changes when supabase-js is bumped
          'vendor-supabase': ['@supabase/supabase-js'],

          // UI icons library
          'vendor-icons': ['lucide-react'],

          // SEO / head management
          'vendor-helmet': ['react-helmet-async'],
        },
      },
    },
  },
})