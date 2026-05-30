import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Set base to '/' for Vercel/Netlify
// Change to '/internshala-clone/' for GitHub Pages
export default defineConfig({
  plugins: [react()],
  base: '/',
})
