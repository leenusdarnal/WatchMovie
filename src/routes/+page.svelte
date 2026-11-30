<script lang="ts">
  import { onMount } from 'svelte';
  import { resolve } from '$app/paths';
  import { catalogue, searchCatalogue } from '#lib/catalogue/catalogue.js';
  import {
    parseWatchlist,
    serializeWatchlist,
    WATCHLIST_STORAGE_KEY
  } from '#lib/catalogue/watchlist.js';

  let query = $state('');
  let activeNav = $state('Discover');
  let savedTitles = $state<string[]>([]);
  let storageReady = $state(false);
  let results = $derived(searchCatalogue(query));
  let visibleTitles = $derived(
    activeNav === 'Watchlist'
      ? results.filter((title) => savedTitles.includes(title.id))
      : activeNav === 'Movies'
        ? results.filter((title) => title.kind === 'movie')
        : activeNav === 'Series'
          ? results.filter((title) => title.kind === 'series')
          : results
  );

  onMount(() => {
    try {
      const knownIds = new Set(catalogue.map((title) => title.id));
      savedTitles = parseWatchlist(window.localStorage.getItem(WATCHLIST_STORAGE_KEY)).filter(
        (id) => knownIds.has(id)
      );
    } catch {
      savedTitles = [];
    }
    storageReady = true;
  });

  $effect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem(WATCHLIST_STORAGE_KEY, serializeWatchlist(savedTitles));
    } catch {
      // Keep the watchlist usable for this session when browser storage is unavailable.
    }
  });

  function toggleSaved(id: string) {
    savedTitles = savedTitles.includes(id)
      ? savedTitles.filter((item) => item !== id)
      : [...savedTitles, id];
  }
</script>

<svelte:head>
  <title>WatchMovie — Discover your next watch</title>
  <meta
    name="description"
    content="Explore films and series, save your watchlist, and discover available sources."
  />
</svelte:head>

<div class="app-shell">
  <a class="skip-link" href="#main-content">Skip to content</a>
  <header class="topbar">
    <a class="brand" href={resolve('/')} aria-label="WatchMovie home">
      <span class="brand-mark" aria-hidden="true">W</span>
      <span>watch<span class="brand-light">movie</span></span>
    </a>
    <nav aria-label="Primary navigation" class="desktop-nav">
      {#each ['Discover', 'Movies', 'Series', 'Watchlist'] as item (item)}
        <button
          class:active={activeNav === item}
          class="nav-link"
          aria-pressed={activeNav === item}
          onclick={() => (activeNav = item)}
        >
          {item}
          {#if item === 'Watchlist' && savedTitles.length > 0}<span class="nav-count"
              >{savedTitles.length}</span
            >{/if}
        </button>
      {/each}
    </nav>
    <div class="topbar-actions">
      <label class="search-box">
        <span class="sr-only">Search titles</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"
          ><circle cx="11" cy="11" r="6.5"></circle><path d="m16 16 4.5 4.5"></path></svg
        >
        <input bind:value={query} placeholder="Search titles..." type="search" />
        {#if query}<button
            class="clear-search"
            aria-label="Clear search"
            onclick={() => (query = '')}>×</button
          >{/if}
      </label>
      <button class="avatar" aria-label="Account settings">L</button>
    </div>
  </header>

  <main id="main-content">
    {#if activeNav === 'Discover'}
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-backdrop" aria-hidden="true"></div>
        <div class="hero-content">
          <div class="eyebrow">
            <span class="eyebrow-dot"></span> THE WATCHLIST EDITION
            <span class="eyebrow-rule"></span>
          </div>
          <p class="hero-kicker">A STORY WORTH STAYING UP FOR</p>
          <h1 id="hero-title">Find your next<br /><em>favorite</em> story.</h1>
          <p class="hero-description">
            A quieter place to discover the films and series you love. Explore your library, compare
            sources, and settle in.
          </p>
          <div class="hero-actions">
            <a class="primary-button" href="#popular"
              >Explore titles <span aria-hidden="true">↗</span></a
            >
            <button class="text-link" onclick={() => (activeNav = 'Watchlist')}
              >Your watchlist <span aria-hidden="true">→</span></button
            >
          </div>
          <div class="hero-meta">
            <span>CURATED FOR THE CURIOUS</span><span class="meta-separator"></span><span
              >FILM · SERIES · STORIES</span
            >
          </div>
        </div>
        <div class="hero-side-note" aria-hidden="true">
          <span>01</span><span class="vertical-line"></span><span>DISCOVER</span>
        </div>
      </section>
    {:else}
      <section class="section-page">
        <p class="section-kicker">
          {activeNav === 'Watchlist' ? 'YOUR COLLECTION' : 'EXPLORE THE LIBRARY'}
        </p>
        <h1 class="page-title">{activeNav}<span class="muted-dot">.</span></h1>
        <p class="section-copy">
          {activeNav === 'Watchlist'
            ? "The stories you've saved for another evening."
            : 'Discover something worth your time.'}
        </p>
      </section>
    {/if}

    <section class="catalogue-section" id="popular" aria-labelledby="popular-title">
      <div class="section-heading">
        <div>
          <p class="section-kicker">A GOOD PLACE TO START</p>
          <h2 id="popular-title">
            {query
              ? 'Search results'
              : activeNav === 'Watchlist'
                ? 'Saved for later'
                : activeNav === 'Discover'
                  ? 'Popular right now'
                  : activeNav}<span class="muted-dot">.</span>
          </h2>
        </div>
        <span class="result-count" aria-live="polite" aria-atomic="true"
          >{visibleTitles.length} TITLES</span
        >
      </div>
      {#if visibleTitles.length === 0}
        <div class="empty-state">
          <span class="empty-icon" aria-hidden="true">⌕</span>
          <h3>{activeNav === 'Watchlist' ? 'Your watchlist is waiting.' : 'No titles found.'}</h3>
          <p>
            {activeNav === 'Watchlist'
              ? 'Save a title with the bookmark control and it will be here.'
              : 'Try another search term.'}
          </p>
          {#if activeNav === 'Watchlist'}<button
              class="text-link"
              onclick={() => (activeNav = 'Discover')}>Browse titles →</button
            >
          {:else}<button class="text-link" onclick={() => (query = '')}>Clear search →</button>{/if}
        </div>
      {:else}
        <div class="title-grid">
          {#each visibleTitles as title, i (title.id)}
            <article class="title-card">
              <a
                href={resolve('/titles/[id]', { id: title.id })}
                class="poster-link"
                aria-label={'View details for ' + title.title}
              >
                <div class={'poster poster-' + title.artworkTone}>
                  <span class="poster-index">WM / 0{i + 1}</span>
                  <span class="poster-name">{title.title}</span>
                  <span class="poster-format">{title.genres.join(' · ').toUpperCase()}</span>
                </div>
              </a>
              <div class="card-details">
                <div>
                  <h3>{title.title}</h3>
                  <p>{title.year} <span>·</span> {title.kind === 'movie' ? 'Feature' : 'Series'}</p>
                </div>
                <button
                  class="save-button"
                  class:saved={savedTitles.includes(title.id)}
                  aria-label={(savedTitles.includes(title.id) ? 'Remove ' : 'Add ') +
                    title.title +
                    ' ' +
                    (savedTitles.includes(title.id) ? 'from' : 'to') +
                    ' watchlist'}
                  aria-pressed={savedTitles.includes(title.id)}
                  onclick={() => toggleSaved(title.id)}
                >
                  {#if savedTitles.includes(title.id)}✓{:else}＋{/if}
                </button>
              </div>
            </article>
          {/each}
        </div>
      {/if}
    </section>

    <section class="provider-note" aria-label="Source information">
      <div class="provider-symbol" aria-hidden="true">◈</div>
      <div>
        <p class="section-kicker">YOUR SOURCES, YOUR CHOICE</p>
        <h2>One library. Your providers.</h2>
        <p>
          Connect and manage supported sources. Availability and playback rights depend on each
          source.
        </p>
      </div>
      <a href={resolve('/settings/providers')} class="outline-button"
        >Manage providers <span aria-hidden="true">↗</span></a
      >
    </section>
  </main>

  <footer class="site-footer">
    <a class="brand footer-brand" href={resolve('/')}
      ><span class="brand-mark" aria-hidden="true">W</span><span
        >watch<span class="brand-light">movie</span></span
      ></a
    >
    <p>Made for stories worth your time.</p>
    <span>© 2026 WATCHMOVIE</span>
  </footer>
</div>
