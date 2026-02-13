import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: ['es2020', 'chrome80', 'firefox78', 'safari14'],
  },
  server: {
    proxy: {
      '/api': { target: 'http://localhost:5174', changeOrigin: true },
    },
  },
})
