import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Base path for GitHub Pages deployment
  base: '/cost-scraper/',
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
  build: {
    // Code splitting configuration
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react')) return 'vendor-react'
          if (id.includes('node_modules/recharts')) return 'vendor-recharts'
          if (id.includes('node_modules/@tanstack/react-table')) return 'vendor-table'
          if (id.includes('node_modules/react-markdown') || id.includes('node_modules/remark-gfm')) return 'vendor-markdown'
          if (id.includes('/src/components/CostCharts.tsx') || id.includes('/src/components/ChatCharts.tsx')) return 'feature-charts'
          if (id.includes('/src/components/ChatInterface.tsx')) return 'feature-chat'
        }
      }
    },
    // Chunk size warning threshold
    chunkSizeWarningLimit: 500,
    // Enable source maps for production debugging
    sourcemap: true
  }
})

