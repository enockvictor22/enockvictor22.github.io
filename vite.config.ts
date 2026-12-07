import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // A username.github.io repository is served from the domain root.
  base: '/',
})