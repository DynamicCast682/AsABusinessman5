import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// const isDocker = process.env.ISDOCKER === '1';
const isDocker = false;
console.log('isDocker', isDocker);

export default defineConfig({
  base: '/',
  publicDir: 'static',
  server: {
    host: true,
    port: 5173,
    proxy: {
      '/realty_objs': {
        target: "http://127.0.0.1:10000/",
        changeOrigin: true,
      },
      '/api': {
        target: "http://127.0.0.1:10000/",
        changeOrigin: true,
      }
    }
  },
  plugins: [
    react()
  ]
})