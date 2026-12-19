import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/GrabbyGrabby/',
  plugins: [react()],
  resolve: { dedupe: ['react', 'react-dom'] },
});
