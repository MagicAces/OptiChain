import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// NOTE: `base` controls the public path. For a GitHub Pages *project* site
// (https://<user>.github.io/<repo>/) set base to '/<repo>/'. It is read from
// the DEPLOY_BASE env var so the same config works locally ('/') and on Pages.
// See README "Deploying" for the one line you change.
export default defineConfig({
  base: process.env.DEPLOY_BASE || '/',
  plugins: [react(), tailwindcss()],
})
