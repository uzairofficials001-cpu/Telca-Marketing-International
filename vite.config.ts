import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ command }) => {
  const isBuild = command === 'build';
  return {
    define: isBuild ? { 'process.env.NODE_ENV': JSON.stringify('production') } : undefined,
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        strategies: 'injectManifest',
        srcDir: 'src',
        filename: 'sw.ts',
        registerType: 'autoUpdate',
        injectRegister: false,
        includeAssets: [
          'icon.svg',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
          'badge-72x72.png'
        ],
        manifest: {
          id: '/',
          start_url: '/',
          scope: '/',
          name: 'Telca Marketing',
          short_name: 'Telca',
          description: 'Performance & Digital Growth Agency Platform and Real-Time Admin Notification Hub',
          theme_color: '#101B35',
          background_color: '#F6F8FC',
          display: 'standalone',
          orientation: 'portrait',
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable'
            }
          ]
        },
        devOptions: {
          enabled: true,
          type: 'module'
        },
        injectManifest: {
          maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
          globIgnores: [
            'index.html',
            '**/index.html',
            '**/assets/aistudio/**',
            '**/images/**',
            '**/AdminPage*',
            '**/AdminCharts*',
            '**/AdminNotifications*',
            '**/firebase*'
          ]
        }
      })
    ],
    build: {
      cssCodeSplit: true,
      rolldownOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) return undefined;
            if (id.includes('react-dom') || id.includes('/react/') || id.includes('scheduler')) return 'react-vendor';
            if (id.includes('lucide-react')) return 'icons-vendor';
            if (id.includes('@firebase') || id.includes('/firebase/')) return 'firebase-vendor';
            return undefined;
          }
        }
      }
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
