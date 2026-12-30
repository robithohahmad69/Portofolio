import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' supaya aset tetap terbaca di GitHub Pages
export default defineConfig({ base: './', plugins: [react()] })
