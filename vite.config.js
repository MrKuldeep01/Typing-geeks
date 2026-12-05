import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { apiPlugin } from './server/apiPlugin.js'

export default defineConfig(({ mode }) => {
  // Empty prefix loads non-VITE_ vars too; they stay on the server and are never bundled.
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      react(),
      tailwindcss(),
      apiPlugin({
        apiKey: env.GEMINI_API_KEY,
        model: env.GEMINI_MODEL || 'gemini-flash-lite-latest',
        rateLimit: { limit: Number(env.RATE_LIMIT_PER_MINUTE) || 10 },
      }),
    ],
  }
})
