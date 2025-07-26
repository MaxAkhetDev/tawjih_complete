import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  server: {
      host: '0.0.0.0', // This makes the server accessible on your local network
      port: 5173,      // You can change this to any available port
  },
});
