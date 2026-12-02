import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  devtools: false,
  return {
    plugins: [react()],
    define: {
      __RAPIDAPI_HOST__: JSON.stringify(
        env.VITE_RAPIDAPI_HOST || 'fragrance-api.p.rapidapi.com'
      ),
    },
  }
})
