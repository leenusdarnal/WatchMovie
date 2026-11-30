<script lang="ts">
  import { resolve } from '$app/paths';
</script>

<svelte:head>
  <title>Provider settings — WatchMovie</title>
  <meta name="description" content="Manage your authorized media source providers." />
</svelte:head>

<main class="settings-page">
  <a class="text-link" href={resolve("/")}>← Back to discovery</a>
  <p class="section-kicker">SOURCE CONFIGURATION</p>
  <h1>Provider settings<span class="muted-dot">.</span></h1>
  <p class="settings-intro">Manage the source integrations used by your WatchMovie catalogue.</p>
  <section class="provider-empty">
    <span aria-hidden="true">◈</span>
    <div>
      <h2>No providers configured</h2>
      <p>
        Provider management is not active in this scaffold. Future integrations will use reviewed
        adapters, validated configuration and server-side secrets.
      </p>
    </div>
  </section>
</main>

<style>
  .settings-page {
    width: min(900px, calc(100% - 40px));
    min-height: 70vh;
    padding: 42px 0 90px;
    margin: 0 auto;
  }
  h1 {
    margin: 0;
    font-size: clamp(36px, 6vw, 64px);
    letter-spacing: -2.5px;
  }
  .settings-intro {
    color: var(--muted);
    font-size: 14px;
  }
  .provider-empty {
    display: flex;
    align-items: flex-start;
    gap: 18px;
    padding: 24px;
    margin-top: 38px;
    border: 1px solid var(--border);
    border-radius: 8px;
    background: var(--surface);
  }
  .provider-empty > span {
    color: var(--accent);
    font-size: 26px;
  }
  .provider-empty h2 {
    margin: 0 0 8px;
    font-size: 16px;
  }
  .provider-empty p {
    max-width: 620px;
    margin: 0;
    color: var(--muted);
    font-size: 12px;
    line-height: 1.7;
  }
</style>
