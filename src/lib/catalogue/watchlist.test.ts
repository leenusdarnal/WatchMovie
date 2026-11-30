import { describe, expect, it } from 'vitest';
import { parseWatchlist, serializeWatchlist } from './watchlist';

describe('watchlist persistence', () => {
  it('returns an empty list when storage has no value or invalid JSON', () => {
    expect(parseWatchlist(null)).toEqual([]);
    expect(parseWatchlist('')).toEqual([]);
    expect(parseWatchlist('{invalid')).toEqual([]);
  });

  it('rejects non-array values and non-string entries', () => {
    expect(parseWatchlist('{"ids":["last-horizon"]}')).toEqual([]);
    expect(parseWatchlist('[null, 12, {}, "blue-static"]')).toEqual(['blue-static']);
  });

  it('trims entries and removes duplicates', () => {
    expect(parseWatchlist('["last-horizon", " last-horizon ", "blue-static", ""]')).toEqual([
      'last-horizon',
      'blue-static'
    ]);
  });

  it('serializes only unique non-empty identifiers', () => {
    expect(serializeWatchlist(['last-horizon', ' last-horizon ', '', 'blue-static'])).toBe(
      '["last-horizon","blue-static"]'
    );
  });
});
