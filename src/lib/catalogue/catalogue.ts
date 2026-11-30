export type MediaKind = 'movie' | 'series';

export type CatalogueTitle = {
  id: string;
  title: string;
  year: number;
  kind: MediaKind;
  genres: string[];
  synopsis: string;
  featured?: boolean;
  artworkTone: 'amber' | 'violet' | 'teal' | 'blue' | 'rose' | 'green';
};

export const catalogue: CatalogueTitle[] = [
  {
    id: 'last-horizon',
    title: 'The Last Horizon',
    year: 2025,
    kind: 'movie',
    genres: ['Science fiction', 'Adventure'],
    synopsis: 'A remote signal draws a small crew toward the edge of the known world.',
    featured: true,
    artworkTone: 'amber'
  },
  {
    id: 'midnight-signal',
    title: 'Midnight Signal',
    year: 2024,
    kind: 'movie',
    genres: ['Thriller', 'Mystery'],
    synopsis: 'A late-night radio host begins receiving calls from a city that does not exist.',
    artworkTone: 'violet'
  },
  {
    id: 'wild-current',
    title: 'Wild Current',
    year: 2025,
    kind: 'movie',
    genres: ['Documentary', 'Nature'],
    synopsis: 'A journey through fragile ecosystems and the communities protecting them.',
    artworkTone: 'green'
  },
  {
    id: 'glass-kingdom',
    title: 'Glass Kingdom',
    year: 2023,
    kind: 'series',
    genres: ['Drama', 'Mystery'],
    synopsis: 'An inheritance brings a divided family back to the house they left behind.',
    artworkTone: 'blue'
  },
  {
    id: 'after-the-rain',
    title: 'After the Rain',
    year: 2024,
    kind: 'movie',
    genres: ['Mystery', 'Drama'],
    synopsis: 'Two strangers trace the same missing afternoon through a quiet coastal town.',
    artworkTone: 'rose'
  },
  {
    id: 'blue-static',
    title: 'Blue Static',
    year: 2025,
    kind: 'series',
    genres: ['Science fiction', 'Drama'],
    synopsis: 'A research team discovers a pattern hidden inside ordinary broadcasts.',
    artworkTone: 'teal'
  }
];

export function searchCatalogue(query: string): CatalogueTitle[] {
  const normalized = query.trim().toLocaleLowerCase();
  if (!normalized) return catalogue;

  return catalogue.filter((title) =>
    [title.title, String(title.year), title.kind, ...title.genres]
      .join(' ')
      .toLocaleLowerCase()
      .includes(normalized)
  );
}
