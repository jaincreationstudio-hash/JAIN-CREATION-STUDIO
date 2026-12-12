import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    define: {
      __IS_STATIC_BUNDLE__: 'false',
    },
    plugins: [
      react(),
      tailwindcss(),
      // Strips static-fallback bundle tags during Vite dev & production builds
      // so Vite uses its native module entry cleanly, while raw downloaded index.html
      // loads the pre-compiled static bundle when opened directly without Node/Vite.
      {
        name: 'strip-static-fallback-tags',
        transformIndexHtml(html: string) {
          return html
            .replace(/<link[^>]*data-static-fallback[^>]*>\s*/g, '')
            .replace(/<script[^>]*data-static-fallback[^>]*><\/script>\s*/g, '');
        },
      },
      // Copies src/assets into dist/ so relative URLs like
      // "./src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
