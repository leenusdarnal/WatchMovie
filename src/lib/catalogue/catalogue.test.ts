import { describe, expect, it } from 'vitest';
import { catalogue, searchCatalogue } from './catalogue';

describe('searchCatalogue', () => {
  it('returns all titles for an empty query', () => {
    expect(searchCatalogue('')).toHaveLength(catalogue.length);
  });

  it('matches title names without case sensitivity', () => {
    expect(searchCatalogue('MIDNIGHT')).toHaveLength(1);
    expect(searchCatalogue('midnight')[0]?.id).toBe('midnight-signal');
  });

  it('matches genres and media kind', () => {
    expect(searchCatalogue('science fiction').map((title) => title.id)).toEqual([
      'last-horizon',
      'blue-static'
    ]);
    expect(searchCatalogue('series').every((title) => title.kind === 'series')).toBe(true);
  });

  it('trims whitespace and returns an empty result for unknown terms', () => {
    expect(searchCatalogue('  blue  ').map((title) => title.id)).toEqual(['blue-static']);
    expect(searchCatalogue('not-a-real-title')).toEqual([]);
  });
});
