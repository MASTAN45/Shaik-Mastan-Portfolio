import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Only scan the app entry for dependencies (faster dev start-up).
  optimizeDeps: { entries: ['index.html'] },
  server: { port: 5173, open: true },
});
