import adapter from '@sveltejs/adapter-static'
import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    sveltekit({
      adapter: adapter(),
      // 404.html is served at any depth, so asset paths must be absolute
      paths: { relative: false },
      csp: {
        mode: 'hash',
        directives: {
          'default-src': ['self'],
          'style-src': ['self', 'unsafe-inline']
        }
      }
    })
  ],
  // Inlined assets become data: URLs, which the CSP blocks
  build: { assetsInlineLimit: 0 }
})
