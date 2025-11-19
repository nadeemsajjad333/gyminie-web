import react from '@vitejs/plugin-react'
import autoprefixer from 'autoprefixer'
import path from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig(() => {
  return {
    // base: '/',
    base: '/dev.gyminine.com/',  // <--- Add this
    build: {
      outDir: 'build',
    },
    css: {
      postcss: {
        plugins: [
          autoprefixer({}), // add options if needed
        ],
      },
    },
    esbuild: {
      loader: 'jsx',
      include: /src\/.*\.jsx?$/,
      exclude: [],
    },
    optimizeDeps: {
      force: true,
      esbuildOptions: {
        loader: {
          '.js': 'jsx',
        },
      },
    },
    plugins: [react()],
    resolve: {
      alias: [
        {
          find: 'src/',
          replacement: `${path.resolve(__dirname, 'src')}/`,
        },
      ],
      extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.scss'],
    },
    server: {
      port: 3000,
      proxy: {
        // https://vitejs.dev/config/server-options.html
      },
    },
  }
})


// gyminine@shagfappproddevserver:~/public_html/dev.gyminine.com/dev.gyminine.com$ cd public
// gyminine@shagfappproddevserver:~/public_html/dev.gyminine.com/dev.gyminine.com/public$ ls
// android-chrome-192x192.png  apple-touch-icon.png  favicon-32x32.png  manifest.json
// android-chrome-512x512.png  favicon-16x16.png     favicon.ico        site.webmanifest