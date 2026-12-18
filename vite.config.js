import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    allowedHosts: ['lifesure-ngx9hltc.manus.space']
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts: ['lifesure-ngx9hltc.manus.space']
  }
});
