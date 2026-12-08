import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  define: { __APP_ENV__: JSON.stringify(process.env.VERCEL_ENV || 'development') },
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    port: 8123,
    host: '0.0.0.0'
  },
  build: {
    chunkSizeWarningLimit: 1500
  }
});
