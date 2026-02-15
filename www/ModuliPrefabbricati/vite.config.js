import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
  ],
  resolve: {
    alias: {
      // Questo risolve il problema del simbolo "@" che puntava a Base44
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    // Opzionale: apre automaticamente il browser all'avvio
    open: true,
  }
});