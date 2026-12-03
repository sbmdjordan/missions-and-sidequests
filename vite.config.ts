import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['gem.svg'],
      manifest: {
        name: 'Missions & Sidequests',
        short_name: 'Quests',
        description: 'Turn your real life into a game.',
        theme_color: '#3a1c71',
        background_color: '#3a1c71',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        icons: [
          { src: 'gem.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
          { src: 'gem-maskable.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'maskable' },
        ],
      },
    }),
  ],
})
