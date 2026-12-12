// src/routes/+layout.ts
// One line that applies to every page under src/routes.
//
// WHY prerender = true here instead of on each page:
// Setting it once at the root means a new page can't forget it. With
// adapter-static (strict: true), a page that isn't prerendered fails the
// build, so this line and the config work as a pair.

export const prerender = true;
