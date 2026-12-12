// svelte.config.js
// Tells SvelteKit how to build the site.
//
// WHY adapter-static and not adapter-auto or adapter-cloudflare:
// The portfolio has no server code (SOP 04). adapter-static writes every page
// out as a plain .html file at build time. Cloudflare Pages then serves files
// only, which is free and unlimited. adapter-cloudflare would build a Worker
// we don't need, and every request would count against the free plan's
// daily Worker limit for no reason.
//
// WHERE IT CAN BREAK:
// If a page ever needs data at request time (a form that posts, say),
// adapter-static will refuse to build it. That's deliberate: it stops a
// server feature sneaking in without going back through SOP 04.

import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter({
      // Output folder. Cloudflare Pages will be told to publish "build".
      pages: 'build',
      assets: 'build',
      // No SPA fallback. Every page is real HTML, so it works with
      // JavaScript off and search engines read full content.
      fallback: undefined,
      // strict: the build fails if any route can't be prerendered,
      // instead of quietly shipping a broken page.
      strict: true
    }),
    prerender: {
      // The prerenderer follows every link on every page. A link to a page
      // that doesn't exist fails the build. This doubles as a free broken
      // link checker before anything goes live.
      handleHttpError: 'fail'
    }
  }
};

export default config;
