import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite';
import { json } from 'stream/consumers';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  mode: 'development',
  define: {
    'import.meta.env.PROD_BASE_URL': JSON.stringify(''),
    'import.meta.env.DEV_BASE_URL': JSON.stringify('http://localhost:8000'),
  }
})
