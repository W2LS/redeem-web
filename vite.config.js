import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

// Perlu untuk menangani __dirname di ES Modules (karena "type": "module" di package.json)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vitejs.dev/config/
export default defineConfig({
  base: '/redeem-web/',
  plugins: [react()],
  resolve: {
    alias: {
      // Baris ini adalah kuncinya:
      // Ini memberitahu Vite bahwa "@" sama dengan "folder-proyek/src"
      '@': path.resolve(__dirname, 'src'),
    },
  },
});