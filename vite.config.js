import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

function fileProtocolSupport() {
  return {
    name: 'file-protocol-support',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml(html) {
      return html
        .replace(
          /<script type="module" crossorigin src="(\.\/assets\/[^"]+)"><\/script>/g,
          '<script defer src="$1"></script>'
        )
        .replace(
          /<link rel="stylesheet" crossorigin href="(\.\/assets\/[^"]+)">/g,
          '<link rel="stylesheet" href="$1">'
        )
    }
  }
}

function portfolioSubpathFallback() {
  const rewrite = (req, _res, next) => {
    if (req.url && req.url.startsWith('/portfolio/')) {
      req.url = req.url.slice('/portfolio'.length) || '/'
    }
    next()
  }
  return {
    name: 'portfolio-subpath-fallback',
    configureServer(server) {
      server.middlewares.use(rewrite)
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite)
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    portfolioSubpathFallback(),
    fileProtocolSupport(),
  ],
  base: "./",
  build: {
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
      },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  devServer: {
    host: 'localhost'
  }
})
