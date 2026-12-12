# Adebayo Samson, developer portfolio

A static portfolio site: home, three case studies, about and contact. Every page is prerendered to plain HTML and served from Cloudflare Pages.

## Run it

```
npm install
npm run dev
```

## Check and build

```
npm run check   # TypeScript and Svelte checks
npm run build   # writes the finished site to /build
```

## Decisions

- **SvelteKit 2 with adapter-static.** No server code, so every page is built ahead of time. Pinned to Kit 2 because that is the version my client projects run on; Kit 3 is new and not worth learning changes for on a static site.
- **Plain CSS with tokens** in `src/lib/styles/tokens.css` instead of Tailwind. One place for every colour, size and space, all explainable without a framework.
- **Unbounded and Onest**, self-hosted through Fontsource, so no page waits on an outside font request. Colours are Volkan's Indigo and Slate palettes; motion and type rules follow the same materials as the AnnyBest store.
- **No analytics, forms or database.** Contact is links only.
