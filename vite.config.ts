import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// VITE_BASE is injected by CI for PR previews (e.g. /blinds-measure/pr-preview/pr-42/).
// Falls back to the production base for local dev and main-branch deploys.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE ?? '/blinds-measure/',
})
