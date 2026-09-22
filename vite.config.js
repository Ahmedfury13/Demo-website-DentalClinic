import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    // Allow preview hosts (e.g. sandboxed live preview domains) to reach the dev server
    allowedHosts: true,
  },
})
