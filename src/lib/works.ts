import { getCollection, type CollectionEntry } from 'astro:content';

export type WorkPage = CollectionEntry<'works'>;

/** 公開する作品ページを新しい順で返す。下書きは npm run dev のときだけ含める */
export async function getWorkPages(): Promise<WorkPage[]> {
  const works = await getCollection('works', (w) => import.meta.env.DEV || !w.data.draft);
  return works.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id));
}
