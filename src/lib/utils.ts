/**
 * Base URL utility for correct asset paths in both dev and production.
 * Uses import.meta.env.BASE_URL which Vite sets automatically:
 * - Development: '/'
 * - Production (GitHub Pages): '/site/'
 */
export const BASE_URL = import.meta.env.BASE_URL