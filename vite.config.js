import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const port = Number(env.PORT) || 5173
  const previewPort = Number(env.PREVIEW_PORT) || port

  const LOCAL = env.VITE_CAREERS_API_URL || env.VITE_TASK_API_URL || 'http://localhost:5000'

  return {
    plugins: [react()],
    server: {
      port,
      strictPort: false,
      proxy: {
        '/uploads': {
          target: LOCAL,
          changeOrigin: true,
          secure: false,
        },
        '/api/properties': {
          target: 'https://fxalerts.applawn.com',
          changeOrigin: true,
          secure: true,
        },
        '/api/destinations': {
          target: 'https://fxalerts.applawn.com',
          changeOrigin: true,
          secure: true,
        },
        '/api': {
          target: LOCAL,
          changeOrigin: true,
          secure: false,
        },
      },
    },
    preview: {
      port: previewPort,
      strictPort: false,
    },
  }
})
