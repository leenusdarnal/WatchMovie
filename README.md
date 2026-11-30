# WatchMovie

A web application for discovering and playing media from user-configured, authorized streaming sources.

## Project status

The repository is at the documentation and architecture stage. The initial implementation plan separates catalogue metadata, source discovery, stream resolution, transport, and browser playback.

## Planned capabilities

- Movie and series catalogue with canonical metadata identifiers.
- Pluggable source-provider registry, beginning with a Torrentio-compatible adapter.
- A normalized stream-candidate model and source selection interface.
- Browser playback for compatible HTTP/HLS streams, with byte-range seeking where supported.
- Subtitle and audio-track selection where supplied by the media stream.
- Provider health checks, timeouts, and graceful failure isolation.
- Security controls for user-configured provider URLs and credentials.

## Important scope

WatchMovie is intended to work with content and sources users are authorized to access. It will not bypass DRM, subscription controls, or other access restrictions. Provider support is subject to applicable law and each provider's terms.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Implementation roadmap](docs/IMPLEMENTATION_ROADMAP.md)
- [Player experience specification](docs/PLAYER_EXPERIENCE.md)
- [Frontend guidelines](docs/FRONTEND_GUIDELINES.md)
- [Modern Web Guidance](docs/MODERN_WEB_GUIDANCE.md)
- [Design tokens](docs/DESIGN_TOKENS.json)
- [SvelteKit baseline](docs/SVELTEKIT_BASELINE.md)

## Development

Implementation choices such as the backend runtime, database, deployment target, and streaming transport will be finalized against the requirements and operational constraints before those components are built.
