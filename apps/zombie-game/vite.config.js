import { defineConfig } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: '.',
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    open: false,
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      input: 'index.html',
      output: {
        manualChunks: (id) => {
          if (id.includes('node_modules/three')) {
            if (id.includes('/src/renderers/')) {
              return 'vendor-three-renderers';
            }
            if (id.includes('/src/core/')) {
              return 'vendor-three-core';
            }
            if (id.includes('/src/geometries/') || id.includes('/src/materials/')) {
              return 'vendor-three-geo-mat';
            }
            if (id.includes('/src/lights/') || id.includes('/src/cameras/') || id.includes('/src/scenes/') || id.includes('/src/objects/')) {
              return 'vendor-three-scene';
            }
            if (id.includes('/src/animation/') || id.includes('/src/loaders/')) {
              return 'vendor-three-anim-load';
            }
            if (id.includes('/src/controls/') || id.includes('/src/helpers/') || id.includes('/src/extras/') || id.includes('/src/audio/')) {
              return 'vendor-three-extras';
            }
            if (id.includes('/src/math/')) {
              return 'vendor-three-math';
            }
            if (id.includes('/src/textures/')) {
              return 'vendor-three-textures';
            }
            if (id.includes('/examples/jsm/postprocessing/')) {
              return 'vendor-three-postprocess';
            }
            return 'vendor-three-base';
          }
          if (id.includes('node_modules/cannon-es')) {
            return 'vendor-physics';
          }
          if (id.includes('node_modules/seedrandom')) {
            return 'vendor-utils';
          }
          if (id.includes('/core/')) return 'core';
          if (id.includes('/world/PhysicsWorld')) return 'physics';
          if (id.includes('/gameplay/')) return 'gameplay';
          if (id.includes('/ai/')) return 'ai';
          if (id.includes('/gen/')) return 'generation';
          if (id.includes('/world/')) return 'world';
          if (id.includes('/ui/') || id.includes('/debug/')) return 'ui';
          if (id.includes('/assets/')) return 'assets';
          if (id.includes('/fx/')) return 'fx';
          if (id.includes('/lighting/')) return 'lighting';
          if (id.includes('/save/')) return 'save';
        },
        chunkFileNames: 'assets/[name]-[hash].js',
      },
    },
    chunkSizeWarningLimit: 500,
  },
  test: {
    include: ['test/**/*.test.js', 'src/**/*.test.js'],
    exclude: ['**/node_modules/**', '**/.omnexx/**'],
  },
  optimizeDeps: {
    include: ['cannon-es', 'seedrandom'],
    exclude: ['three'],
  },
  resolve: {
    alias: [
      { find: /^three$/, replacement: path.join(__dirname, 'node_modules/three/src/Three.js') },
      { find: /^three\/examples\/jsm/, replacement: path.join(__dirname, 'node_modules/three/examples/jsm') },
    ],
  },
});