import { resolve } from 'node:path';
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        'altcha_worker': resolve(__dirname, 'src/altcha_worker.js'),
      },
      output: {
        entryFileNames: assetInfo =>
          assetInfo.name === 'altcha_worker' ? 'assets/[name].js' : 'assets/[name]-[hash].js',
      },
    },
  },
})
