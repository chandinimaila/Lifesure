import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    allowedHosts: [
      'lifesure-ngx9hltc.manus.space',
      'bigk6jin7x-hakxaomfnq-ue.a.run.app'
    ]
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts: [
      'lifesure-ngx9hltc.manus.space',
      'bigk6jin7x-hakxaomfnq-ue.a.run.app'
    ]
  }
});

