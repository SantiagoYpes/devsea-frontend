import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/oceanic": "http://localhost:3000/api",
      "/products": "http://localhost:3000/api"
    }
  }
})
