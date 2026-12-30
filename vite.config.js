import base44 from "@base44/vite-plugin"
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// VITE_BASE_PATH lets the app be served from a sub-path (e.g. GitHub Pages
// project sites at /<repo>/). Defaults to "/" for root hosting (local dev,
// Netlify/Vercel, custom domains).
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [
    base44({
      // Support for legacy code that imports the base44 SDK with @/integrations, @/entities, etc.
      // can be removed if the code has been updated to use the new SDK imports from @base44/sdk
      legacySDKImports: process.env.BASE44_LEGACY_SDK_IMPORTS === 'true',
      // Base44 editor/runtime notifiers are disabled: this site is self-hosted
      // and must make no calls back to the Base44 platform.
      hmrNotifier: false,
      navigationNotifier: false,
      analyticsTracker: false,
      visualEditAgent: false
    }),
    react(),
  ]
});
