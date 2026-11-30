# Svelte ecosystem research for WatchMovie

Reviewed: 30 November 2026
Discovery source: https://madewithsvelte.com/

This is a curated evaluation, not a recommendation to install every featured package. WatchMovie prioritizes a small dependency graph, accessible controls, SSR safety and a custom Cinema visual identity.

## Adopt now: SvelteKit 3

The application scaffold has been updated to the SvelteKit 3 generation.

- SvelteKit: 3.4.1
- Svelte: 5.59.2
- Vite: 8.4.0
- @sveltejs/vite-plugin-svelte: 7.3.2
- @sveltejs/adapter-auto: 9.0.0
- TypeScript: 6.0.0
- Node.js: 22.17 or newer

SvelteKit 3 moves configuration to the sveltekit() plugin in vite.config.ts, removes svelte.config.js, and changes the standard library alias from $lib to #lib. See the migration guide before using older SvelteKit examples.

Official references:
- https://svelte.dev/blog/sveltekit-3-is-here
- https://svelte.dev/docs/kit/migrating-to-sveltekit-3

## Candidate ecosystem projects

### shadcn-svelte — selectively adopt

Project: https://shadcn-svelte.com/
GitHub: https://github.com/huntabyte/shadcn-svelte

Accessible, customizable components that can be copied into the app. Good fit for future dialogs, command/search palette, dropdown menus, tooltips, tabs and settings controls. Use only the components we actually need; do not replace the existing Cinema styling with a generic component-library theme.

### Runed — evaluate when rune utilities are needed

Project: https://runed.dev/
GitHub: https://github.com/svecosystem/runed

A collection of utilities built around Svelte runes. Potentially useful for reusable browser-aware state and interaction utilities. Keep simple $state/$derived implementation where sufficient; add Runed only when a concrete repeated behavior benefits from it.

### Sentry for Svelte — defer until production telemetry

Project: https://sentry.io/for/svelte/
Showcase entry: https://madewithsvelte.com/sentry-for-svelte

Useful for production exception reporting, browser/environment context and performance monitoring. Integrate after deployment and privacy policy are settled. Scrub credentials, query strings, provider URLs, playback tokens and other sensitive values; avoid collecting viewing history unnecessarily.

### SveltePlot — defer

Project: https://svelteplot.dev/
GitHub: https://github.com/svelteplot/svelteplot

A reactive D3-based visualization framework. Not needed for the consumer discovery/player experience. Reconsider only if an admin dashboard later needs charts for catalogue health, provider uptime or system metrics.

## Deliberately not adopted

- Large general-purpose UI kits: unnecessary for the current custom visual language.
- Separate SPA routers: SvelteKit already provides routing.
- Extra animation and scrolling libraries: native CSS and browser APIs are enough until a measured need appears.
- Analytics and monitoring SDKs: defer until data collection, consent, retention and deployment decisions are documented.

## Implementation checklist

- [x] Move SvelteKit configuration into vite.config.ts.
- [x] Use the #lib package import alias.
- [x] Raise the Node.js CI runtime to the SvelteKit 3 minimum.
- [x] Remove Tailwind's Vite plugin because the current interface uses custom CSS and no utility classes.
- [ ] Generate and commit a lockfile from a network-enabled environment.
- [ ] Run install, type checks, lint, tests and production build under Node.js 22.17+.
- [ ] Verify the chosen deployment adapter with a real deployment build.
- [ ] Add shadcn-svelte components only when the corresponding accessible interaction is implemented.
- [ ] Add Sentry only after privacy-safe telemetry requirements are approved.
