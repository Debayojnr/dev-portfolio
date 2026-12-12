// vite.config.ts
// Vite is the tool that runs the dev server and does the build. SvelteKit is
// added to it as a plugin, and that's all this file needs. Everything
// SvelteKit-specific lives in svelte.config.js instead, so there is one
// place for each kind of setting.

import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [sveltekit()]
});
