# Modern Web Guidance for WatchMovie

This document records the project-specific guidance applied from the installed Modern Web Guidance skill. It complements `FRONTEND_GUIDELINES.md`; it does not claim that the app has been implemented or tested.

## Discovery command status

The prescribed package search was attempted:

```sh
npx -y modern-web-guidance@latest search "Improve WatchMovie SvelteKit movie discovery UI: responsive poster grids and horizontal shelves, accessible search, image loading priority, Core Web Vitals, player interactions" --skill-version 2026_09_04-7de96777
```

It timed out in the current environment. Therefore, the recommendations below are based on the installed skill's directly available guide files, not on a successful live package search or retrieval.

## Apply these patterns

### 1. Prioritize the actual hero artwork

- Render the above-the-fold hero artwork as an HTML `<img>` or `<picture>`, not a CSS background, so the browser can discover it early.
- Set `fetchpriority="high"` on the single LCP candidate (at most one or two genuinely critical images).
- Never combine high fetch priority with lazy loading.
- Use `loading="lazy"` for normal below-the-fold posters; do not also set low fetch priority on these.
- Reserve width, height, or aspect ratio to prevent layout shift.
- If artwork is decorative CSS, provide AVIF/WebP/JPEG alternatives with `image-set()`, and keep a standard fallback before it. Do not use CSS image-set for the LCP hero unless it is also preloaded appropriately.

### 2. Defer only confirmed off-screen heavy shelves

- First profile whether a shelf is actually expensive. Do not apply rendering deferral indiscriminately.
- For large, self-contained shelves strictly below the initial viewport, `content-visibility: auto` can reduce off-screen layout and paint work.
- Pair it with a realistic `contain-intrinsic-size` estimate to prevent scroll jumps.
- Never apply it to the hero, header, search, or other initial-viewport content.
- Test sequential keyboard navigation and assistive-technology reachability across deferred sections.
- Avoid `content-visibility: hidden` for content that users need to discover with screen readers or browser Find.

### 3. Use semantic structure before ARIA

- Use `header`, `nav`, `main`, and `footer` landmarks with a skip link to the main content.
- Keep one clear page-level `h1` and a sequential heading hierarchy for shelves and title sections.
- Use lists for repeated poster results and shelves where appropriate.
- Prefer native buttons, links, labels, inputs, and dialogs over simulated controls.
- Give every input an explicit associated label; placeholders are not labels.
- Give icon-only controls meaningful accessible names and maintain visible `:focus-visible` styles.
- Use ARIA only when native HTML does not express the required semantics, and implement the full keyboard behavior for any custom pattern.

### 4. Build responsive layouts around the component, not just the viewport

- Use CSS Grid with `repeat(auto-fit, minmax(...))` for responsive poster grids when cards should fill available tracks.
- Use Flexbox for one-dimensional toolbars and shelf controls; use `gap` rather than child margins.
- Set `min-width: 0` on flex/grid children that contain long titles or metadata to prevent overflow.
- Consider container queries for poster cards that appear in different contexts (full-width shelf vs narrow sidebar), so their internal layout responds to their available width.
- Do not use visual reordering (`order` or reverse flex direction) on interactive content if it makes keyboard order differ from visual order.
- Use `100%` rather than `100vw` for full-width layout to avoid scrollbar-induced horizontal overflow.

### 5. Make horizontal shelves discoverable without making them mandatory

- Keep touch scrolling and keyboard scrolling available.
- Provide visible next/previous controls when useful and ensure controls have accessible names and disabled states at boundaries.
- A subtle edge fade or gradient may indicate that more cards exist, but it must not cover card content or controls.
- Do not depend on scroll-state container queries for core functionality; the guide reports limited browser support (Chrome/Edge only). If an indicator is important, use an Intersection Observer sentinel fallback or provide always-visible controls.
- Do not hide essential card actions behind hover.

### 6. Respect progressive enhancement and browser support

- Use modern CSS features only when they materially improve the interface.
- Check feature support before relying on newly available APIs; provide a basic layout and interaction fallback.
- In particular, scroll-state container queries are not broadly supported, while Grid, Flexbox, container queries, and `image-set()` are widely available.
- Keep the baseline experience fully usable if an enhancement is ignored by the browser.

## WatchMovie implementation checklist

- [ ] Hero LCP artwork is an HTML image with high fetch priority and intrinsic dimensions.
- [ ] Only below-the-fold poster art is lazy-loaded.
- [ ] No hero image is lazy-loaded or hidden in an unpreloaded CSS background.
- [ ] Deferred shelves are measured, below the fold, paired with intrinsic size, and keyboard-tested.
- [ ] Main landmarks, skip link, heading order, labels, names, and focus indicators are present.
- [ ] Poster grids adapt to available width without visual/DOM order mismatch.
- [ ] Shelves remain usable by touch, keyboard, and pointer, with clear overflow affordances.
- [ ] Unsupported enhancements degrade to a functional standard layout.
- [ ] Screenshots and interaction checks are performed at mobile and desktop widths before marking the UI complete.

## Source guides read

- `performance/optimize-image-priority.md`
- `performance/defer-rendering-heavy-content.md`
- `performance/deliver-optimized-decorative-images.md`
- `accessibility/accessibility.md`
- `css/css-layout.md`
- `ui-atoms/scrollability-affordance-hints.md`
