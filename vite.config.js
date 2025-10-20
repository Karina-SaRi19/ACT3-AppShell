import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  
  // Configuración para PWA
  build: {
    // Generar manifest para el Service Worker
    manifest: true,
    rollupOptions: {
      output: {
        // Nombres consistentes para mejor caching
        entryFileNames: 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]'
      }
    }
  },
  
  // Copiar archivos públicos
  publicDir: 'public'
})