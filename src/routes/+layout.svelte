<script lang="ts">
  let { children } = $props();
</script>

<svelte:head>
  <title>WatchMovie — Discover your next watch</title>
  <meta
    name="description"
    content="Discover movies and series, compare available sources, and continue watching."
  />
</svelte:head>

{@render children()}
