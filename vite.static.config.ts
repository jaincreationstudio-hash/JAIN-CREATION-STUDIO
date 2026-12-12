import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

// Builds a classic browser-compatible IIFE bundle into ./static-build/
// so opening index.html directly via file:// or uploading the extracted folder
// to any static web host works immediately without Node.js or a build step.
export default defineConfig({
  mode: 'production',
  base: './',
  publicDir: false,
  define: {
    'process.env.NODE_ENV': '"production"',
    __IS_STATIC_BUNDLE__: 'true',
  },
  plugins: [react({jsxRuntime: 'automatic'}), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, '.'),
    },
  },
  build: {
    outDir: 'static-build',
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      entry: path.resolve(import.meta.dirname, 'src/main.tsx'),
      name: 'JainCreationStudiosApp',
      formats: ['iife'],
      fileName: () => 'app.js',
    },
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          if (assetInfo.names?.some((n) => n.endsWith('.css'))) {
            return 'app.css';
          }
          return '[name][extname]';
        },
      },
    },
  },
});
