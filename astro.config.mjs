// @ts-check
import { defineConfig } from 'astro/config';

// While the site is previewed at https://bestchrisdailey.github.io/chrisdailey.org/
// the GitHub Actions workflow sets SITE_BASE=/chrisdailey.org. Once the custom
// domain is connected, the base becomes "/".
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://www.chrisdailey.org',
  base: process.env.SITE_BASE ?? '/',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  redirects: {
    '/product': '/',
    '/surveys-1': '/surveys/',
    // The contact page was removed for now.
    '/contact': '/about/',
  },
});
