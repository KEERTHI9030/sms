import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  base: '/sms/',   // 👈 ADD YOUR REPOSITORY NAME HERE
  plugins: [react()],
})