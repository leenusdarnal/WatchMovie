# WatchMovie Player Experience Specification

## Purpose

Define the player route and its interaction contract before implementing media delivery. The player consumes a normalized playback session; it does not understand Torrentio, add-on response formats, or provider-specific payloads.

This specification covers the authorized HTTP/HLS playback MVP. It does not define a BitTorrent engine or any access-control bypass.

## 1. User journey

1. The user opens a movie or episode detail page.
2. The user requests source discovery explicitly.
3. Available candidates are normalized and shown with provider provenance and only the technical details actually supplied.
4. The user selects a candidate.
5. The application validates the candidate and creates a short-lived playback session.
6. The player route opens with the title context and playback status.
7. The player starts the media if the browser supports the format and the source is authorized.
8. The user can pause, seek, change volume, select available tracks, enter fullscreen, and leave playback.
9. Resume progress is saved according to the user's preference and the session's capabilities.

Do not automatically start discovery for every keystroke or silently select an unverified source.

## 2. Route and page structure

Suggested routes:

- /watch/[mediaId] for a movie.
- /watch/[mediaId]/[season]/[episode] for an episode.

The route should contain:
- A clear return-to-title action.
- The player surface with stable aspect ratio.
- A concise title and episode label where applicable.
- Playback status and recovery actions.
- Track controls only when tracks are available.
- Optional next-episode action only when the next episode is known.

Avoid placing dense metadata, unrelated recommendations, or provider configuration beside the active player.

## 3. Playback session contract

The UI should consume a typed, validated session response similar to the following. This is a proposed application contract, not an assertion that upstream providers expose these fields.

    type PlaybackSession = {
      sessionId: string;
      mediaId: string;
      source: {
        providerId: string;
        providerName: string;
        authorizationStatus: "permitted";
      };
      media: {
        url: string;
        mimeType?: string;
        transport: "http" | "hls";
        expiresAt?: string;
        supportsRange: boolean;
      };
      tracks: {
        audio: Array<{ id: string; label: string; language?: string }>;
        subtitles: Array<{
          id: string;
          label: string;
          language?: string;
          url: string;
          format: "vtt";
          default?: boolean;
        }>;
      };
      resume: {
        enabled: boolean;
        positionSeconds?: number;
      };
    };

The server must validate and normalize upstream data before returning a session. Do not return provider credentials, raw upstream payloads, or internal transport details to the browser.

The session URL must be short-lived where the upstream source requires it. Do not place long-lived credentials in query strings or browser-visible page data.

## 4. Player state model

Represent player status explicitly:

| State | Meaning | User-facing behavior |
|---|---|---|
| idle | No session has been requested | Show a deliberate Play/Retry action |
| creating-session | Server is validating the selected source | Show progress and prevent duplicate submissions |
| loading | Session exists; media is being loaded | Show title and loading indicator |
| playing | Media is playing | Show normal controls |
| paused | Playback is paused | Keep controls available |
| buffering | Playback temporarily lacks data | Show unobtrusive buffering feedback |
| ended | Media reached the end | Offer replay and next episode when known |
| expired | Session or source URL expired | Offer to resolve the selected source again |
| unsupported | Browser cannot play the supplied format | Explain the limitation and offer another compatible source |
| failed | Network or upstream failure | Explain the failure and provide a safe retry path |

State transitions must be driven by session responses and media events, not by elapsed-time guesses. A retry should cancel or invalidate the previous session before creating another.

## 5. Controls and interaction requirements

Required controls for the MVP:
- Play and pause.
- Seek with current time and duration.
- Volume and mute.
- Fullscreen.
- Captions/subtitle toggle and selection when subtitle tracks exist.
- Return/back action.
- Clear playback error and retry action.

Conditional controls:
- Audio track selection only when multiple selectable tracks are provided.
- Next episode only when the catalogue confirms the next episode.
- Resume only when progress is available and the user has enabled it.

Interaction requirements:
- All controls must work by keyboard and pointer/touch.
- Every icon-only control must have an accessible name and visible focus.
- Touch targets should be at least 44 by 44 CSS pixels where practical.
- Do not rely on hover to reveal essential controls.
- Do not intercept browser shortcuts unnecessarily.
- Seeking must clamp to the valid media duration and handle live/unknown-duration media without NaN or invalid ranges.
- Avoid saving progress on every time-update event; throttle writes and send a final update on pause, route exit, and completion where possible.

## 6. Resume progress

- Store progress against a stable media/episode ID and user identity or local anonymous profile.
- Resume only when the user has enabled the feature and a valid position exists.
- Do not resume from a position very close to the end; treat the item as completed using a documented threshold.
- Provide a way to restart from the beginning and clear progress.
- Do not persist signed media URLs, credentials, or provider secrets with watch progress.
- Handle out-of-order progress updates so an older request cannot overwrite a newer position.

## 7. Error and recovery behavior

Errors should be actionable and should not expose internal details.

- Session creation rejected: explain that the selected source could not be used and return to source selection.
- Source unavailable or expired: allow source re-resolution; do not loop retries indefinitely.
- Unsupported format: explain that the browser cannot play this format and allow another source to be selected.
- Network interruption: offer retry and preserve the user's position when the media element can report it.
- Subtitle failure: keep video playback running and show a non-blocking subtitle error.
- Provider failure: isolate it to the selected source; do not imply that the entire catalogue is unavailable.

Never show raw stack traces, upstream response bodies, internal IPs, tokens, or signed URLs in error messages.

## 8. Responsive behavior

- Mobile: player fills available width, respects safe areas, keeps primary controls reachable, and avoids requiring hover.
- Tablet: use a focused player column with title context below or above it.
- Desktop: center the player in a bounded content column; avoid stretching video beyond its intended aspect ratio.
- Landscape mobile: prioritize video area and keep controls usable without covering captions.
- Ensure page layout remains usable when the on-screen keyboard or browser chrome changes viewport height.

## 9. Accessibility

- Use a native video element for supported sources and native controls where custom controls would reduce reliability.
- Provide captions through valid WebVTT tracks when supplied and supported.
- Keep status messages in a polite live region; reserve assertive announcements for urgent failures.
- Ensure focus order follows visual and reading order.
- Provide keyboard operation for play/pause, seek, volume, captions, and fullscreen, while avoiding conflicts with assistive technology shortcuts.
- Respect reduced-motion settings and do not flash loading or error states.
- Do not use color alone for playing, buffering, or error states.

## 10. Privacy and security

- Playback session creation and source validation happen on the server.
- Treat media URLs and subtitle URLs as untrusted; apply the same SSRF and redirect protections described in the architecture.
- Do not proxy arbitrary browser-supplied URLs.
- Do not log full media URLs, signed query strings, or subtitle credentials.
- Keep playback sessions short-lived and revoke or expire them when practical.
- Make watch-progress persistence visible and controllable.
- Do not claim a source is authorized merely because a provider returned it; the authorization decision must be an explicit application policy.

## 11. Acceptance criteria

The player MVP is ready for implementation sign-off when:
- A valid authorized HTTP/HLS fixture can create a session and play in supported browsers.
- Invalid, expired, and unsupported sessions produce distinct states.
- Play, pause, seek, volume, fullscreen, and available subtitle selection work on keyboard and touch.
- No absent audio/subtitle track control is shown.
- Resume progress can be enabled, disabled, cleared, and restarted from the beginning.
- A failed provider or subtitle track does not crash the player route.
- Mobile portrait, mobile landscape, tablet, and desktop layouts have been visually reviewed.
- No credentials, raw provider payloads, signed URLs, or internal errors leak into client-visible data or logs.

## 12. Test fixtures to prepare

Create deterministic, rights-cleared fixtures for:
- Short MP4 with H.264/AAC and byte-range support.
- HLS VOD playlist with multiple segments.
- MP4 with WebVTT subtitles.
- Unsupported codec/container combination.
- Expired or unreachable media URL.
- HTTP server that correctly handles ranges and one that does not.
- Network interruption during playback.

Use these fixtures for automated integration tests and manual browser checks. Do not use copyrighted commercial media as a test fixture without permission.
