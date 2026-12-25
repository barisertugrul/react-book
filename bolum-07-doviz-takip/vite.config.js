import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/kurlar': {
        target: 'https://www.tcmb.gov.tr',
        changeOrigin: true,
      },
    },
  },
})
