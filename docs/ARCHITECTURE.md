# WatchMovie Architecture

## 1. Purpose and scope

WatchMovie is a browser-based catalogue and playback application. It separates media metadata, source discovery, stream resolution, media delivery, and playback so that provider integrations can be added without coupling them to the player.

The initial provider target is Torrentio-compatible stream discovery. Additional Stremio-compatible add-ons and other adapters may be added later.

**Authorization boundary:** the application is for media and streams users are authorized to access. It must not bypass DRM, subscription checks, paywalls, or other access controls. Provider integrations must respect applicable law and provider terms.

## 2. System boundaries

```text
Browser UI
  ├── Catalogue and title details
  ├── Provider settings
  ├── Stream selection
  └── Video player
         │
Application API
  ├── Metadata/catalogue service
  ├── Provider registry and adapter runner
  ├── Candidate normalizer and ranking
  ├── Playback session manager
  └── User preferences and watch progress
         │
Integrations
  ├── Metadata provider(s)
  ├── Torrentio-compatible adapter
  ├── Stremio add-on adapter
  └── Future Torznab/RSS/custom adapters
         │
Playback transport (separate service boundary)
  ├── Authorized direct HTTP/HLS sources
  ├── Byte-range proxy where permitted
  └── Optional managed media processing
```

The browser must not be expected to speak ordinary BitTorrent TCP/uTP directly. Browser WebRTC-based P2P is a separate, optional transport and will not be assumed to reach the full conventional BitTorrent swarm.

## 3. Core modules

### 3.1 Catalogue and metadata

- Represent movies and series with canonical external identifiers where available (for example IMDb IDs).
- Keep metadata independent from provider-specific IDs and stream descriptors.
- Model movie, series, season, and episode requests consistently.
- Treat metadata as descriptive information, not proof that a stream is authorized.

### 3.2 Provider registry

Each provider is registered with a stable ID, display name, adapter type, configuration schema, enabled state, priority, and timeout policy.

The registry should support:
- Add, edit, enable, disable, and remove provider configurations.
- Validate configuration before saving.
- Test connectivity without blocking other providers.
- Per-provider timeouts, rate limits, and circuit breaking.
- Clear provenance so every candidate identifies its source.

Do not execute arbitrary provider-supplied code in the application process. Prefer fixed, reviewed adapter implementations and declarative configuration.

### 3.3 Adapter contract

Adapters translate provider-specific responses into a common internal model. A conceptual contract:

```ts
type MediaRequest = {
  kind: "movie" | "series";
  externalId: string;
  season?: number;
  episode?: number;
};

type StreamCandidate = {
  providerId: string;
  displayName: string;
  title?: string;
  infoHash?: string;
  fileIndex?: number;
  url?: string;
  resolution?: string;
  sizeBytes?: number;
  seeders?: number;
  codec?: string;
  audio?: string;
  language?: string;
  subtitles?: Array<{ language?: string; url: string; format?: string }>;
  transport: "http" | "hls" | "magnet" | "torrent" | "unknown";
  authorizationStatus: "unverified" | "permitted" | "blocked";
};
```

This is a starting contract, not a promise that every provider supplies every field. Missing values must remain unknown rather than being guessed.

Adapters should expose a search/resolve operation, health check, configuration validation, and provider-specific error mapping. Normalize and deduplicate candidates by stable torrent identity (info hash plus file index) when those fields exist; otherwise use a conservative URL/provider identity.

### 3.4 Candidate selection

Display source provenance and known technical properties. Ranking may consider resolution, codec compatibility, language, file size, provider preference, and verified availability.

Seeder counts and cached labels are provider-reported hints, not guarantees of speed, safety, quality, or authorization. Do not imply otherwise.

### 3.5 Playback and transport

Keep stream discovery separate from the transport that supplies media bytes.

Initial transport priority:
1. Authorized direct HTTP or HLS streams.
2. Authorized byte-range-capable HTTP delivery.
3. Additional transport implementations only after a separate legal, security, and operational review.

A browser video element cannot play every container/codec combination. Prefer native browser-compatible formats. Where permitted and operationally justified:
- Remux compatible video into a browser-friendly container without re-encoding video.
- Transcode only when required, with explicit CPU/GPU capacity limits.
- Convert supported text subtitles such as SRT to WebVTT for native track playback.

Do not attempt DRM circumvention or remove access controls.

### 3.6 Seeking and HTTP ranges

Where the upstream source and authorization allow it, implement correct HTTP range semantics:
- Honor valid `Range` requests.
- Return `206 Partial Content` and accurate `Content-Range`.
- Return `Accept-Ranges: bytes` only when range support is actually available.
- Handle `416 Range Not Satisfiable` correctly.
- Bound concurrent reads and cancel obsolete seek/read-ahead work.

If a future managed transport maps byte offsets to torrent pieces, it must be isolated behind the transport interface and undergo its own security, bandwidth, copyright, and deployment review. Do not expose raw swarm functionality by default.

### 3.7 Playback sessions and user experience

- Create short-lived playback sessions.
- Track resume position and completion state.
- Provide subtitle/audio selection only when tracks are available.
- Show honest loading, unsupported-format, unavailable-source, and network-error states.
- Avoid claiming quality or availability that the source has not confirmed.

## 4. Security and privacy

User-supplied provider URLs and upstream stream URLs are untrusted input.

Required controls:
- Allow only explicitly supported URL schemes, normally HTTPS for provider configuration.
- Prevent SSRF: block loopback, private, link-local, reserved, and internal network destinations; re-check resolved IPs and redirects.
- Restrict redirect count and outbound ports; apply request timeouts and response-size limits.
- Do not permit arbitrary local file, shell, or protocol-handler access.
- Encrypt provider credentials and tokens at rest; never return secrets to the browser or log them.
- Apply per-user and per-provider rate limits.
- Enforce session concurrency, bandwidth, and processing limits.
- Validate MIME types and upstream response headers.
- Keep secrets out of source control and CI logs.
- Provide abuse reporting, source disablement, and a documented takedown process.

## 5. Storage and operations

Persist only what is needed: provider configuration, user preferences, catalogue references, and watch progress. Treat media cache as temporary and bounded.

If media caching is introduced:
- Define per-session and global quotas.
- Set TTLs and cleanup on idle/termination.
- Use LRU or another explicit eviction policy.
- Prevent one session from exhausting disk.
- Do not retain media longer than operationally necessary.

Instrument provider latency/failures, playback startup time, playback errors, and resource usage without logging credentials or unnecessary viewing details. Publish a clear privacy and acceptable-use policy before production.

## 6. Deployment boundaries

The frontend, application API, and any media transport/processing service have different resource and security profiles. Keep the media plane independently scalable and do not assume a serverless request handler is suitable for long-lived high-bandwidth media delivery.

Choose hosting, database, and runtime after validating:
- Long-lived connection and streaming support.
- Egress bandwidth and cost.
- Range-request behavior.
- Storage and cleanup requirements.
- FFmpeg availability and hardware acceleration needs.
- Provider terms and deployment jurisdiction.

## 7. Decisions still open

The source analysis does not settle these choices; they require prototype measurements:
- Backend runtime and torrent/HTTP transport implementation.
- Metadata source and licensing/terms.
- Database and persistence model.
- Hosting and media egress architecture.
- Whether any managed transcoding is economically viable.
- Authentication and account model.
- Whether browser WebRTC transport is worth supporting.

## 8. Quality attributes

- Provider failure isolation: one failed provider must not fail catalogue or other providers.
- Bounded resource use: every network, storage, and processing operation has limits.
- Observability: failures are diagnosable without exposing secrets.
- Extensibility: adapters do not depend on player internals.
- Honest UX: unknown metadata is shown as unknown.
- Compliance: provider and content access is permission-based and reportable.
