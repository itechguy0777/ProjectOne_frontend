import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const backend = {
  target: 'https://final-project-4-kjpv.onrender.com',
  changeOrigin: true,
  configure: (proxy) => {
    proxy.on('proxyReq', (req) => req.removeHeader('origin'))
  },
}

export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': backend, '/auth': backend } },
})