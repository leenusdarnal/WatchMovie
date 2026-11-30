# WatchMovie Frontend Guidance

This document turns the existing WatchMovie discovery prototype and the selected Cinema design system into implementation rules. It is a working standard for the first frontend build, not evidence that a screen has already been implemented or visually tested.

## Proposed frontend baseline

- **Framework:** SvelteKit with TypeScript.
- **Styling:** Tailwind CSS v4, using CSS-first theme variables.
- **Rendering:** use server rendering for public catalogue and title pages where it improves first load and link previews; keep credentials and provider integration code server-only.
- **Design:** Cinema dark system, using the exported tokens in [DESIGN_TOKENS.json](./DESIGN_TOKENS.json).
- **Icons:** Solar, bold-duotone. Keep this family and variant; resolve exact icon names from the icon library when implementing each screen.
- **Media:** native browser playback for supported, authorized HTTP/HLS streams; media transport and any processing service remain separate from the UI.

The framework and CSS versions should be locked when Phase 0 scaffolding is created. Do not copy APIs from older SvelteKit or Tailwind tutorials without checking the installed version's official documentation.

## Visual direction

The existing prototype's visual direction is Cinema: near-black charcoal surfaces, high-contrast type, large film artwork, restrained controls, and a focused navigation shell.

### Surface and color rules

- Use the tokens in `DESIGN_TOKENS.json`; do not invent a second palette in page components.
- The page background is the base surface. A card should be only one tonal step above its parent; controls should be visibly distinct from cards.
- In dark mode, establish depth with a slightly lighter fill and a consistent subtle outline. Do not rely on black drop shadows on a black page.
- Do not wrap every region in a card. Use spacing, alignment, and artwork to structure shelves; reserve containers for content that behaves as one selectable or movable unit.
- Use the white primary token for primary actions and selected states. Use semantic success, warning, and destructive tokens only for those meanings.
- Never use color alone to communicate source status, availability, errors, or selection; pair it with a label or icon.
- Do not ship an auto-inverted light theme. A light theme needs its own deliberate token and contrast review.

### Artwork and catalogue layout

- Movie and series cards should use actual licensed or otherwise authorized artwork, with meaningful alt text. A generic gradient plus centered icon is not a poster substitute.
- Reserve a stable poster aspect ratio and dimensions before an image loads to prevent layout shift.
- Use a prominent featured title area, then clear shelves such as Trending, Recently Added, and Continue Watching only when their data exists.
- Keep card metadata concise: title, year, and one useful status or genre detail. Do not turn every poster into a dense text panel.
- The first viewport should have one dominant task (discover or resume something) and at most one secondary action. Put detailed metadata and advanced filters further down or on the title page.
- Horizontal shelves must show that more items are available and support keyboard scrolling. On touch devices, do not hide essential actions behind hover.

## Search and discovery behavior

- Use a real, labelled `type="search"` input and a named clear button.
- For instant search, debounce requests by roughly 150–300 ms, preserve all characters typed, and cancel or ignore stale responses.
- Do not issue expensive provider discovery for every keystroke. Use local/metadata suggestions while typing and run full source discovery after a deliberate submit or title selection.
- Keep existing results visible while a refinement request loads. Do not flash a blank list for each keystroke.
- Make suggestions keyboard operable: Up/Down to move, Enter to select, Escape to dismiss. Use the correct combobox/listbox semantics when autocomplete is implemented.
- Show result counts and announce updates through a polite live region.
- Reflect shareable search terms and catalogue filters in the URL so refresh and Back/Forward preserve the user's view.
- A zero-result state must identify the query or filter that returned nothing and offer a clear next step. Keep search and active filters visible.
- Distinguish a genuine empty response from a failed request. A provider timeout must never look like “no titles found.”

## Provider and stream selection UX

- Identify the provider on every candidate; never hide provenance.
- Show only properties the provider actually supplied. Missing resolution, codec, language, size, or seeder data stays unknown rather than being guessed.
- Mark cached, available, or healthy states only when the provider contract supports that statement. Provider-reported values are hints, not performance guarantees.
- Let a failed provider fail independently. The rest of catalogue and provider results should remain usable.
- Use inline section-level errors for one provider's failure, with a retry where safe. Do not replace the entire page when one source is unavailable.
- Keep source discovery and playback states separate: discovered, resolving, ready, unsupported, unavailable, and failed are different outcomes.

## Player UX

- The player is its own focused screen or route, not a pop-up crammed into the catalogue.
- Make play/pause, seek, volume, captions, and full-screen controls discoverable and keyboard operable. Keep touch targets at least 44×44 CSS pixels where practical.
- Expose audio and subtitle selection only when the active media source actually provides those tracks.
- Keep the current title and episode context visible without letting surrounding metadata compete with playback.
- Provide clear states for resolving, buffering, unsupported format, network failure, and provider expiry. Every failure needs a recovery action or an honest explanation.
- Persist resume position only when the user has chosen a mode that supports it, and make clearing/resetting progress possible.
- Do not claim that a stream is safe, authorized, cached, or guaranteed to play unless the application has evidence for that exact claim.

## SvelteKit implementation conventions

- Keep provider adapters, credentials, upstream request signing, and any database access in server-only modules. Never serialize secrets into page data or send them to browser code.
- Use server `load` functions when data access needs private environment variables or server resources. Use universal `load` only for public fetches that do not require secrets or private resources.
- Keep page data serializable and small. Return the data needed by the current route, not raw upstream payloads or complete media objects.
- Put provider calls behind a typed service boundary. UI components should consume normalized domain types, not parse Torrentio or add-on JSON.
- Validate every upstream response at the boundary. Treat all provider responses as untrusted and make malformed data an expected adapter error.
- Keep route components focused on composition. Put reusable cards, shelves, search controls, provider status, and player controls into small components with explicit props and events.
- Prefer progressive enhancement for forms and settings that can use native form behavior.
- Use the framework's official routing, load, error, environment-variable, and deployment-adapter APIs for the version actually installed.

## Tailwind CSS conventions

- Use Tailwind CSS v4's CSS-first `@theme` tokens rather than adding a legacy JavaScript config for simple theme changes.
- Import the Cinema tokens once in the global stylesheet and map the semantic color variables into Tailwind's theme namespaces.
- Keep component-specific layout utilities close to the component, but avoid duplicating palette values or inventing unrelated one-off colors.
- Use a class-based dark variant only if the app later supports an explicit theme toggle; the initial Cinema theme is dark by design.
- Do not use arbitrary values to bypass a missing design token when the value should be shared. Add a token deliberately instead.
- Keep design tokens stable across breakpoints; responsive rules should change layout, not silently change the visual identity.

## Accessibility requirements

These are build requirements, not a later polish pass.

- Use native links, buttons, inputs, selects, and dialogs before adding ARIA roles.
- Every non-decorative image has descriptive alt text. Decorative images use empty alt text.
- Every input has an associated visible or visually-hidden label. Placeholders are examples, not labels.
- Icon-only buttons have accessible names.
- Preserve a visible `:focus-visible` indicator with at least 3:1 contrast against adjacent colors.
- Maintain WCAG AA contrast: 4.5:1 for normal text and 3:1 for large text and meaningful UI boundaries.
- Do not communicate availability or errors by color alone.
- Maintain a logical heading order and DOM order.
- Keep all important interactions usable by keyboard; do not make hover the only way to reveal a control.
- Use 44×44px as the preferred touch target size for interactive controls.
- Give dialogs correct focus entry, focus containment, Escape behavior, and focus restoration.
- Respect `prefers-reduced-motion`. Motion is opt-in inside `@media (prefers-reduced-motion: no-preference)`; avoid parallax and decorative entrance choreography.

## Performance requirements

- Use responsive image sources and explicit dimensions/aspect ratios for poster and hero artwork.
- Lazy-load below-the-fold artwork; prioritize only the actual hero artwork needed for the first view.
- Avoid eager-loading every poster or requesting provider streams before the user selects a title.
- Debounce search and bound provider fan-out, request timeouts, and response sizes.
- Keep long-running media delivery outside ordinary page-rendering work. Do not buffer whole videos in application memory.
- Keep public metadata cache policy separate from personalized watch progress and tokenized playback URLs. Private or user-specific responses must not enter shared public caches.
- Defer heavy playback helpers until the player route needs them. Do not ship media-processing code in the discovery page bundle.
- Reserve media and artwork geometry to prevent layout shift, and measure real page performance before claiming it is fast.

## Error, loading, and empty states

Every asynchronous region should distinguish:
1. Initial loading.
2. Loaded with data.
3. Loaded with no data.
4. Partial failure (one provider or section failed).
5. Complete failure.
6. Retry in progress.

Use a skeleton only when the first data set is not yet available. During a refinement, preserve previous results and show unobtrusive progress. Errors should say what failed and what the user can do next; never show raw stack traces, provider secrets, or internal exception text.

## Responsive and release checks

Review at minimum at 390px, 768px, 1440px, and 1728px widths. Check:
- No horizontal page overflow; intentional horizontal shelves remain discoverable.
- Header, search, poster grid, title page, provider selection, and player controls reflow without clipping.
- Artwork does not distort and controls do not overlap subtitles or safe areas.
- Touch controls remain reachable without hover.
- Keyboard-only navigation can reach every action.
- Reduced-motion preference is honored.
- Empty, timeout, partial-provider-failure, unsupported-codec, and playback-recovery states render correctly.
- The page remains usable on a slow connection and while artwork is still loading.

Before calling a UI screen complete, inspect a rendered screenshot at desktop and mobile widths, run the relevant accessibility and copy checks, and check actual interactions. A source-only review is not visual validation.

## Reference documentation

- [SvelteKit load functions](https://svelte.dev/docs/kit/load)
- [SvelteKit routing](https://svelte.dev/docs/kit/routing)
- [SvelteKit environment variables](https://svelte.dev/docs/kit/$env-static-private)
- [Tailwind CSS theme variables](https://tailwindcss.com/docs/theme)
- [Tailwind CSS dark mode](https://tailwindcss.com/docs/dark-mode)
- [WCAG 2.1](https://www.w3.org/TR/WCAG21/)
