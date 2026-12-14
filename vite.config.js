/**
 * ================================================================================
 * File: vite.config.js
 * Author: ADM (Abhishek Darsh Manar) 2025 Fall - Software Engineering (CSCI-3428-1)
 * Modified by: Sumit Ahmed (Team Init) 2026 Fall - Security headers (Content Security Policy)
 *   added to the built site
 * Description: Vite build configuration with React plugin for fast development
 * and optimized production builds.
 * ================================================================================
 */

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Content Security Policy: the browser only loads scripts from this site, and only
 * contacts the services the site really uses (weather, map tiles, a few photos).
 * Added to the built site only, because the development server needs inline scripts.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'", // Leaflet positions the map with inline styles
  "img-src 'self' data: blob: https://*.tile.openstreetmap.org https://cdnjs.cloudflare.com https://images.unsplash.com",
  "connect-src 'self' https://api.open-meteo.com",
  "media-src 'self' blob:",
  "font-src 'self' data:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

const securityHeaders = () => ({
  name: 'security-headers',
  apply: 'build',
  transformIndexHtml: () => [
    { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' },
    { tag: 'meta', attrs: { name: 'referrer', content: 'strict-origin-when-cross-origin' }, injectTo: 'head-prepend' },
  ],
})

/**
 * Vite Configuration
 * @see https://vite.dev/config/
 */
export default defineConfig({
  // React plugin enables JSX transformation and HMR (Hot Module Replacement)
  plugins: [react(), securityHeaders()],
  // Lets the course server (ugdev) serve the built site
  preview: { allowedHosts: ['ugdev.cs-smu.ca'] },
})
