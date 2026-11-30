import { error } from '@sveltejs/kit';
import { catalogue } from '$lib/catalogue/catalogue';
import type { PageServerLoad } from './$types';

export const prerender = true;

export const load: PageServerLoad = ({ params }) => {
  const title = catalogue.find((item) => item.id === params.id);

  if (!title) {
    error(404, 'Title not found');
  }

  return { title };
};
