# Svelte ecosystem research for WatchMovie

Reviewed: 30 November 2026
Discovery source: https://madewithsvelte.com/

This is a curated evaluation, not a recommendation to install every featured package. WatchMovie prioritizes a small dependency graph, accessible controls, SSR safety and a custom Cinema visual identity.

## Adopt now: SvelteKit 3

The application scaffold has been migrated to the SvelteKit 3 generation.

- SvelteKit: 3.4.1
- Svelte: 5.59.2
- Vite: 8.4.0
- @sveltejs/vite-plugin-svelte: 7.3.2
- @sveltejs/adapter-auto: 9.0.0
- TypeScript: 6.0.3
- svelte-check: 4.7.8
- Node.js: 24 in CI (SvelteKit 3's documented minimum is Node.js 22.17)

SvelteKit 3 moves configuration to the `sveltekit()` plugin in `vite.config.ts`, removes `svelte.config.js`, and changes the standard library alias from `$lib` to `#lib`. See the migration guide before using older SvelteKit examples.

Official references:

- https://svelte.dev/blog/sveltekit-3-is-here
- https://svelte.dev/docs/kit/migrating-to-sveltekit-3
- https://svelte.dev/docs/kit/$app-paths

## Candidate ecosystem projects

### shadcn-svelte — selectively adopt

Project: https://shadcn-svelte.com/
GitHub: https://github.com/huntabyte/shadcn-svelte

Accessible, customizable components that can be copied into the app. Good fit for future dialogs, command/search palette, dropdown menus, tooltips, tabs and settings controls. Use only the components we actually need; do not replace the existing Cinema styling with a generic component-library theme.

### Runed — evaluate when rune utilities are needed

Project: https://runed.dev/
GitHub: https://github.com/svecosystem/runed

A collection of utilities built around Svelte runes. Potentially useful for reusable browser-aware state and interaction utilities. Keep simple `$state`/`$derived` implementation where sufficient; add Runed only when a concrete repeated behavior benefits from it.

### Sentry for Svelte — defer until production telemetry

Project: https://sentry.io/for/svelte/
Showcase entry: https://madewithsvelte.com/sentry-for-svelte

Useful for production exception reporting, browser/environment context and performance monitoring. Integrate after deployment and privacy policy are settled. Scrub credentials, query strings, provider URLs, playback tokens and other sensitive values; avoid collecting viewing history unnecessarily.

### SveltePlot — defer

Project: https://svelteplot.dev/
GitHub: https://github.com/svelteplot/svelteplot

A reactive D3-based visualization framework. Not needed for the consumer discovery/player experience. Reconsider only if an admin dashboard later needs charts for catalogue health, provider uptime or system metrics.

## Product references from the showcase

### Immich — strongest architecture reference

Showcase: https://madewithsvelte.com/immich
Repository: https://github.com/immich-app/immich

Immich is a maintained SvelteKit-based photo and video library. Its product is not the same as WatchMovie, but it is a useful reference for media-library interaction patterns: browse/search, metadata-driven organization, responsive media grids and keeping the media catalogue distinct from file delivery services. Treat its architecture as study material, not as a dependency to copy wholesale.

### BestShelf — collection UX reference

Showcase: https://madewithsvelte.com/bestshelf

A desktop movie/series collection app. Useful for watchlist and personal-library ideas, but its Electron packaging means it is not a direct SvelteKit web-app starter.

### Movie:Hub — visual prototype reference only

Showcase: https://madewithsvelte.com/moviehub
Repository: https://github.com/tguelcan/MovieHub

A Netflix-like SvelteKit and TMDB demo. The showcase reports its repository as unmaintained with its latest commit several years old. Use it only to understand common catalogue/detail-page patterns; do not copy its old SvelteKit APIs or dependencies into this SvelteKit 3 codebase.

### GroupTube and embedz — not part of the MVP

Showcase: https://madewithsvelte.com/grouptube
Video component: https://madewithsvelte.com/embedz

GroupTube is a synchronized YouTube watch-together product, while embedz is an embedding component. Neither provides the authorized HTTP/HLS media-session and transport requirements in WatchMovie's player specification. Revisit group-watching only as a separate feature; do not treat an embed component as the media player foundation.

## Deliberately not adopted

- Large general-purpose UI kits: unnecessary for the current custom visual language.
- Separate SPA routers: SvelteKit already provides routing.
- Extra animation and scrolling libraries: native CSS and browser APIs are enough until a measured need appears.
- Analytics and monitoring SDKs: defer until data collection, consent, retention and deployment decisions are documented.

## Implementation checklist

- [x] Move SvelteKit configuration into vite.config.ts.
- [x] Use the #lib package import alias with explicit .js specifiers for TypeScript source imports.
- [x] Use Node.js 24 in CI.
- [x] Remove Tailwind dependencies and its Vite plugin; the current interface uses custom CSS and no utility classes.
- [x] Generate and commit package-lock.json; CI uses npm ci.
- [x] Pass Svelte/TypeScript checks, Prettier, ESLint, Vitest and production build on GitHub Actions.
- [ ] Verify the chosen deployment adapter with a real deployment build.
- [ ] Add shadcn-svelte components only when the corresponding accessible interaction is implemented.
- [ ] Add Sentry only after privacy-safe telemetry requirements are approved.

## Dependency-resolution correction

An earlier CI run failed because `typescript@6.0.0` was not available as a stable npm release. The dependency is now pinned to the stable `typescript@6.0.3`, with `svelte-check@4.7.8`. The lockfile has been committed and the passing CI workflow uses `npm ci`, so dependency resolution is reproducible from the repository lockfile.
