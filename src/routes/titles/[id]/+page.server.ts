import { error } from '@sveltejs/kit';
import { catalogue } from '#lib/catalogue/catalogue.js';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () => catalogue.map(({ id }) => ({ id }));

export const prerender = true;

export const load: PageServerLoad = ({ params }) => {
  const title = catalogue.find((item) => item.id === params.id);

  if (!title) {
    error(404, 'Title not found');
  }

  return { title };
};
