/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import tailwindcss from '@tailwindcss/vite';
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js';

// Marks every entry chunk as client code so React Server Components frameworks
// (Next.js App Router) can import the library without a 'use client' wrapper.
// Runs last so the directive stays first, ahead of the injected CSS; the extra
// line is mirrored in the source map.
const USE_CLIENT = "'use client';\n";

function clientDirectivePlugin() {
  return {
    name: 'use-client-directive',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      for (const chunk of Object.values(bundle)) {
        if (chunk.type !== 'chunk' || !chunk.isEntry) continue;
        chunk.code = USE_CLIENT + chunk.code;
        if (chunk.map) chunk.map.mappings = `;${chunk.map.mappings}`;
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    dts({
      tsconfigPath: './tsconfig.types.json',
      outDir: 'dist',
      indexName: 'index',
      bundleTypes: {
        extractorConfig: {
          mainEntryPointFilePath: './dist/index.d.ts',
          dtsRollup: {
            enabled: true,
            untrimmedFilePath: './dist/index.d.ts',
          },
        },
      },
      insertTypesEntry: true,
    }),
    tailwindcss({
      injectInto: 'css-in-js',
    }),
    cssInjectedByJsPlugin(),
    clientDirectivePlugin(),
  ],
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    port: 3000,
    open: true,
  },
  test: {
    exclude: ['node_modules'],
    environment: 'jsdom',
    globals: true,
    setupFiles: './setupTests.ts',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'json-summary'],
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 80,
        statements: 80,
      },
    },
  },
  build: {
    outDir: 'dist',
    cssMinify: true,
    sourcemap: true,
    minify: 'terser',
    cssCodeSplit: false,
    reportCompressedSize: false,
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    lib: {
      entry: 'src/index.ts',
      name: 'uiKit',
      formats: ['es', 'cjs'],
      fileName: format => `index.${format}.js`,
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
    },
  },
});
