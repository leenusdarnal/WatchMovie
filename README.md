# WatchMovie

A responsive discovery and watchlist interface for movies and series, with a modular architecture for user-configured, authorized media sources.

## Current scaffold

- SvelteKit with Svelte 5 and TypeScript.
- Vite and Tailwind CSS v4.
- Cinema-inspired dark discovery interface.
- Search across the local sample catalogue.
- Movie/series filters and an in-memory watchlist.
- Server-rendered title detail route with statically enumerated sample titles.
- Provider settings placeholder, intentionally not connected to upstream services.
- ESLint, Prettier, Svelte/TypeScript checks, Vitest and GitHub Actions CI.

The sample catalogue uses fictional titles and CSS artwork treatments. It is UI fixture data, not a real metadata feed or streaming catalogue.

## Requirements

- Node.js 22 (CI runtime).
- npm.

## Development

```sh
npm ci
npm run dev
```

## Quality checks

```sh
npm run check
npm run lint
npm test
npm run build
```

## Project structure

- `src/routes` — file-based application routes.
- `src/lib/catalogue` — typed media catalogue model and search helpers.
- `src/app.css` — global Cinema theme and responsive styles.
- `.github/workflows/app-ci.yml` — application checks on relevant pull requests and pushes to main.

## Architecture boundaries

Provider adapters, credentials, database connections and playback session creation must remain server-only. The browser receives validated, minimal DTOs rather than credentials or raw provider responses. User-configured endpoints must be protected against SSRF, unsafe redirects, oversized responses and abusive request rates.

The application is intended for sources and media users are authorized to access. It does not bypass DRM, paywalls, subscriptions or other access controls.

## Deployment

The scaffold uses `adapter-auto` while the deployment target is evaluated. If Cloudflare Workers is selected, replace it with `@sveltejs/adapter-cloudflare` and validate bindings, runtime compatibility and the real deployment build before release.

See the `docs/` directory for architecture, roadmap, design, player requirements and framework guidance.
