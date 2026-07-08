import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://mark-portfolio.dev',
  // HTML compression: remove whitespace from production output
  compressHTML: true,
  integrations: [
    sitemap({
      // Custom filter: exclude error pages from sitemap
      filter: (page) =>
        !page.includes('/404') &&
        !page.includes('/500'),
      // Set lastmod, changefreq, priority per path
      serialize(item) {
        // Home: highest priority
        if (item.url === 'https://mark-portfolio.dev/' || item.url === 'https://mark-portfolio.dev') {
          return { ...item, changefreq: 'weekly', priority: 1.0, lastmod: new Date() };
        }
        // Blog/portfolio: more frequent updates
        if (item.url.includes('/blog') || item.url.includes('/portfolio')) {
          return { ...item, changefreq: 'weekly', priority: 0.8, lastmod: new Date() };
        }
        // Static pages
        return { ...item, changefreq: 'monthly', priority: 0.5, lastmod: new Date() };
      },
    }),
  ],
  // Image optimization: Astro's built-in sharp service handles WebP/AVIF conversion
  // when using <Image /> or getImage() from 'astro:assets'. No additional config needed;
  // sharp auto-selects the best format per image.
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Modern browser target → smaller bundles, no legacy polyfills needed
      target: 'esnext',
      // Lightning CSS: faster build + smaller CSS output than default cssnano
      cssMinify: 'lightningcss',
      // Modulepreload links let the browser discover JS chunks in parallel
      modulePreload: {
        polyfill: false,
      },
    },
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});
