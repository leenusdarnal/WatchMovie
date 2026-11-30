export const WATCHLIST_STORAGE_KEY = 'watchmovie.watchlist.v1';

export function parseWatchlist(raw: string | null): string[] {
  if (!raw) return [];

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const ids = parsed.filter(
      (item): item is string => typeof item === 'string' && item.trim().length > 0
    );
    return [...new Set(ids.map((id) => id.trim()))];
  } catch {
    return [];
  }
}

export function serializeWatchlist(ids: readonly string[]): string {
  const validIds = ids.filter((id) => typeof id === 'string' && id.trim().length > 0);
  return JSON.stringify([...new Set(validIds.map((id) => id.trim()))]);
}
