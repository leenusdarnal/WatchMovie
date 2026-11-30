<script lang="ts">
  import { resolve } from '$app/paths';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
</script>

<svelte:head>
  <title>{data.title.title} — WatchMovie</title>
  <meta name="description" content={data.title.synopsis} />
</svelte:head>

<main class="detail-page">
  <a class="text-link" href={resolve('/')}>← Back to discovery</a>
  <div class="detail-layout">
    <div class={'detail-art poster poster-' + data.title.artworkTone} aria-hidden="true">
      <span class="poster-index">WATCHMOVIE ORIGINAL CATALOGUE</span>
      <span class="poster-name">{data.title.title}</span>
      <span class="poster-format">{data.title.genres.join(' · ').toUpperCase()}</span>
    </div>
    <section class="detail-copy">
      <p class="section-kicker">{data.title.kind.toUpperCase()} · {data.title.year}</p>
      <h1>{data.title.title}<span class="muted-dot">.</span></h1>
      <p class="detail-genres">{data.title.genres.join('  /  ')}</p>
      <p class="detail-synopsis">{data.title.synopsis}</p>
      <div class="detail-notice">
        <span aria-hidden="true">◈</span>
        <div>
          <strong>Sources are not connected yet</strong>
          <p>
            Provider discovery and playback will be added in a later implementation phase. This demo
            catalogue contains fictional sample titles.
          </p>
        </div>
      </div>
      <a href={resolve('/settings/providers')} class="outline-button"
        >Manage providers <span aria-hidden="true">↗</span></a
      >
    </section>
  </div>
</main>

<style>
  .detail-page {
    width: min(1120px, calc(100% - 40px));
    min-height: 70vh;
    margin: 0 auto;
    padding: 42px 0 90px;
  }
  .detail-layout {
    display: grid;
    grid-template-columns: minmax(220px, 360px) 1fr;
    align-items: center;
    gap: clamp(32px, 7vw, 90px);
    margin-top: 35px;
  }
  .detail-art {
    aspect-ratio: 2 / 2.75;
    width: 100%;
    box-shadow: 0 30px 90px #0008;
  }
  .detail-copy h1 {
    margin: 0;
    font-size: clamp(38px, 6vw, 70px);
    letter-spacing: -3px;
    line-height: 1.02;
  }
  .detail-genres {
    color: var(--accent-soft);
    font-size: 12px;
    letter-spacing: 0.04em;
  }
  .detail-synopsis {
    max-width: 550px;
    margin: 24px 0;
    color: #b0b2b9;
    font-size: 15px;
    line-height: 1.8;
  }
  .detail-notice {
    display: flex;
    gap: 14px;
    max-width: 560px;
    padding: 17px;
    margin-bottom: 24px;
    border: 1px solid #4d3b2c;
    border-radius: 7px;
    background: #1a1713;
    color: var(--accent-soft);
  }
  .detail-notice strong {
    font-size: 12px;
  }
  .detail-notice p {
    margin: 6px 0 0;
    color: #a7a19b;
    font-size: 11px;
    line-height: 1.6;
  }
  @media (max-width: 650px) {
    .detail-layout {
      grid-template-columns: minmax(0, 1fr);
      gap: 28px;
    }
    .detail-art {
      width: min(68%, 300px);
      margin: 0 auto;
    }
  }
</style>
