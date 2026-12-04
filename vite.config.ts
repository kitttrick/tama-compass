import { cloudflare } from '@cloudflare/vite-plugin'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// The Cloudflare plugin (after react, as Cloudflare's guide says) runs the dev
// server in Cloudflare's own runtime and makes `npm run build` produce
// something `wrangler deploy` can ship. It reads wrangler.jsonc.
export default defineConfig({
  plugins: [react(), cloudflare({ viteEnvironment: { name: 'worker' } })],
  // For the footer's "Last updated" date: the moment this build was made.
  define: { __BUILD_DATE__: JSON.stringify(new Date().toISOString()) },
  environments: {
    worker: { build: { sourcemap: true } },
  },
})
