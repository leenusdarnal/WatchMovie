<script lang="ts">
  type TitleCard = {
    title: string;
    year: string;
    format: string;
    gradient: string;
    featured?: boolean;
  };

  const titles: TitleCard[] = [
    { title: 'The Last Horizon', year: '2025', format: 'Sci-fi · Feature', gradient: 'poster-one' },
    { title: 'Midnight Signal', year: '2024', format: 'Thriller · Feature', gradient: 'poster-two' },
    { title: 'Wild Current', year: '2025', format: 'Documentary', gradient: 'poster-three' },
    { title: 'Glass Kingdom', year: '2023', format: 'Drama · Series', gradient: 'poster-four' },
    { title: 'After the Rain', year: '2024', format: 'Mystery · Feature', gradient: 'poster-five' },
    { title: 'Blue Static', year: '2025', format: 'Sci-fi · Series', gradient: 'poster-six' }
  ];

  let query = $state('');
  let activeNav = $state('Discover');
  let savedTitles = $state<string[]>([]);
  let filteredTitles = $derived(
    titles.filter((title) => title.title.toLowerCase().includes(query.trim().toLowerCase()))
  );

  function toggleSaved(title: string) {
    savedTitles = savedTitles.includes(title)
      ? savedTitles.filter((item) => item !== title)
      : [...savedTitles, title];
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
    <a class="brand" href="/" aria-label="WatchMovie home">
      <span class="brand-mark" aria-hidden="true">W</span>
      <span>watch<span class="brand-light">movie</span></span>
    </a>

    <nav aria-label="Primary navigation" class="desktop-nav">
      {#each ['Discover', 'Movies', 'Series', 'Watchlist'] as item}
        <button
          class:active={activeNav === item}
          class="nav-link"
          onclick={() => (activeNav = item)}
        >
          {item}
          {#if item === 'Watchlist' && savedTitles.length > 0}
            <span class="nav-count">{savedTitles.length}</span>
          {/if}
        </button>
      {/each}
    </nav>

    <div class="topbar-actions">
      <label class="search-box">
        <span class="sr-only">Search titles</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"></circle><path d="m16 16 4.5 4.5"></path></svg>
        <input bind:value={query} placeholder="Search titles..." type="search" />
        <kbd>/</kbd>
      </label>
      <button class="avatar" aria-label="Account settings">L</button>
    </div>
  </header>

  <main id="main-content">
    {#if activeNav === 'Discover'}
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-backdrop" aria-hidden="true"></div>
        <div class="hero-content">
          <div class="eyebrow"><span class="eyebrow-dot"></span> THE WATCHLIST EDITION <span class="eyebrow-rule"></span></div>
          <p class="hero-kicker">A STORY WORTH STAYING UP FOR</p>
          <h1 id="hero-title">Find your next<br /><em>favorite</em> story.</h1>
          <p class="hero-description">
            A quieter place to discover the films and series you love. Explore your library, compare sources, and settle in.
          </p>
          <div class="hero-actions">
            <a class="primary-button" href="#popular">Explore titles <span aria-hidden="true">↗</span></a>
            <a class="text-link" href="#watchlist">Your watchlist <span aria-hidden="true">→</span></a>
          </div>
          <div class="hero-meta"><span>CURATED FOR THE CURIOUS</span><span class="meta-separator"></span><span>FILM · SERIES · STORIES</span></div>
        </div>
        <div class="hero-side-note" aria-hidden="true"><span>01</span><span class="vertical-line"></span><span>DISCOVER</span></div>
      </section>
    {:else if activeNav === 'Watchlist'}
      <section class="section-page">
        <p class="section-kicker">YOUR COLLECTION</p>
        <h1 class="page-title">Watchlist<span class="muted-dot">.</span></h1>
        <p class="section-copy">The stories you've saved for another evening.</p>
      </section>
    {:else}
      <section class="section-page">
        <p class="section-kicker">EXPLORE THE LIBRARY</p>
        <h1 class="page-title">{activeNav}<span class="muted-dot">.</span></h1>
        <p class="section-copy">Discover something worth your time.</p>
      </section>
    {/if}

    <section class="catalogue-section" id="popular" aria-labelledby="popular-title">
      <div class="section-heading">
        <div>
          <p class="section-kicker">A GOOD PLACE TO START</p>
          <h2 id="popular-title">{query ? 'Search results' : activeNav === 'Watchlist' ? 'Saved for later' : 'Popular right now'}<span class="muted-dot">.</span></h2>
        </div>
        <span class="result-count">{activeNav === 'Watchlist' ? savedTitles.length : filteredTitles.length} TITLES</span>
      </div>

      {#if activeNav === 'Watchlist'}
        {#if savedTitles.length === 0}
          <div class="empty-state">
            <span class="empty-icon" aria-hidden="true">＋</span>
            <h3>Your watchlist is waiting.</h3>
            <p>Save a title with the bookmark control and it will be here.</p>
            <button class="text-link" onclick={() => (activeNav = 'Discover')}>Browse titles →</button>
          </div>
        {:else}
          <div class="title-grid">
            {#each titles.filter((title) => savedTitles.includes(title.title)) as title}
              <article class="title-card">
                <div class="poster {title.gradient}"><span class="poster-index">WM / 0{titles.indexOf(title) + 1}</span><span class="poster-name">{title.title}</span></div>
                <div class="card-details"><div><h3>{title.title}</h3><p>{title.year} <span>·</span> {title.format}</p></div><button class="save-button saved" aria-label={'Remove ' + title.title + ' from watchlist'} onclick={() => toggleSaved(title.title)}>✓</button></div>
              </article>
            {/each}
          </div>
        {/if}
      {:else if filteredTitles.length === 0}
        <div class="empty-state">
          <span class="empty-icon" aria-hidden="true">⌕</span>
          <h3>No titles found.</h3>
          <p>Try another search term.</p>
          <button class="text-link" onclick={() => (query = '')}>Clear search →</button>
        </div>
      {:else}
        <div class="title-grid">
          {#each filteredTitles as title, i}
            <article class="title-card">
              <a href="#title-details" class="poster-link" aria-label={'View details for ' + title.title}>
                <div class="poster {title.gradient}">
                  <span class="poster-index">WM / 0{i + 1}</span>
                  <span class="poster-name">{title.title}</span>
                  <span class="poster-format">{title.format.toUpperCase()}</span>
                </div>
              </a>
              <div class="card-details">
                <div><h3>{title.title}</h3><p>{title.year} <span>·</span> {title.format}</p></div>
                <button class="save-button" class:saved={savedTitles.includes(title.title)} aria-label={(savedTitles.includes(title.title) ? 'Remove ' : 'Add ') + title.title + ' ' + (savedTitles.includes(title.title) ? 'from' : 'to') + ' watchlist'} aria-pressed={savedTitles.includes(title.title)} onclick={() => toggleSaved(title.title)}>
                  {#if savedTitles.includes(title.title)}✓{:else}＋{/if}
                </button>
              </div>
            </article>
          {/each}
        </div>
      {/if}
    </section>

    <section class="provider-note" aria-label="Source information">
      <div class="provider-symbol" aria-hidden="true">◈</div>
      <div><p class="section-kicker">YOUR SOURCES, YOUR CHOICE</p><h2>One library. Your providers.</h2><p>Connect and manage supported sources. Availability and playback rights depend on each source.</p></div>
      <a href="#providers" class="outline-button">Manage providers <span aria-hidden="true">↗</span></a>
    </section>
  </main>

  <footer class="site-footer">
    <a class="brand footer-brand" href="/"><span class="brand-mark" aria-hidden="true">W</span><span>watch<span class="brand-light">movie</span></span></a>
    <p>Made for stories worth your time.</p>
    <span>© 2026 WATCHMOVIE</span>
  </footer>
</div>
