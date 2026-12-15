import type { APIRoute, GetStaticPaths } from 'astro';
import { renderOg } from '../../../lib/og';
import { getWorkPages, type WorkPage } from '../../../lib/works';

/** 作品ページの共有画像（/og/work/<ファイル名>.png） */
export const getStaticPaths = (async () => {
  const works = await getWorkPages();
  return works.map((work) => ({ params: { slug: work.id }, props: { work } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ work: WorkPage }> = async ({ props }) => {
  const png = await renderOg({ kicker: '作ったもの', title: props.work.data.title, foot: props.work.data.made.replace(/(\d{4})年(\d{1,2})月/, (_, y, m) => `${y}.${m.padStart(2, '0')}`) });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
