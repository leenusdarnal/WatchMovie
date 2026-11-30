# WatchMovie

A responsive discovery and watchlist interface for movies and series, with a modular architecture for user-configured, authorized media sources.

## Current scaffold

- SvelteKit 3.4.1, Svelte 5.59.2 and TypeScript 6.0.3.
- Vite 8.4.0 and the official SvelteKit Vite plugin 7.3.2.
- Lightweight custom CSS and a Cinema-inspired dark discovery interface.
- Search across the local sample catalogue.
- Movie/series filters and a browser-persisted watchlist.
- Server-rendered title detail route with statically enumerated sample titles.
- Provider settings placeholder, intentionally not connected to upstream services.
- ESLint, Prettier, Svelte/TypeScript checks, Vitest and GitHub Actions CI.

The sample catalogue uses fictional titles and CSS artwork treatments. It is UI fixture data, not a real metadata feed or streaming catalogue.

## Requirements

- Node.js 22.17 or newer (CI uses Node.js 24).
- npm.

## Development

```sh
npm install
npm run dev
```

When the generated `package-lock.json` has been committed, use `npm ci` for clean reproducible installs.

## Quality checks

```sh
npm run check
npm run lint
npm test
npm run build
```

## Project structure

- `src/routes` — file-based application routes.
- `src/lib/catalogue` — typed media catalogue model and search helpers, imported through the `#lib` alias.
- `src/app.css` — global Cinema theme and responsive styles.
- `.github/workflows/app-ci.yml` — app checks on relevant pull requests and pushes to main.
- `docs/MADE_WITH_SVELTE_RESEARCH.md` — curated Svelte ecosystem review and adoption decisions.

## Architecture boundaries

Provider adapters, credentials, database connections and playback session creation must remain server-only. The browser receives validated, minimal DTOs rather than credentials or raw provider responses. User-configured endpoints must be protected against SSRF, unsafe redirects, oversized responses and abusive request rates.

The application is intended for sources and media users are authorized to access. It does not bypass DRM, paywalls, subscriptions or other access controls.

## Deployment

The scaffold uses `@sveltejs/adapter-auto` while the deployment target is evaluated. If Cloudflare Workers is selected, use the SvelteKit 3-compatible `@sveltejs/adapter-cloudflare` and validate bindings, runtime compatibility and the real deployment build before release.

See the `docs/` directory for architecture, roadmap, design, player requirements and framework guidance.
