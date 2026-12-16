import type { APIRoute } from 'astro';
import { getPublishedCollection } from '../lib/published-content';
import { escapeXml } from '../lib/xml';

const staticPages = ['/', '/projects/', '/experiments/', '/insights/', '/archive/', '/writing/', '/about/', '/cv/'];

export const GET: APIRoute = async ({ site }) => {
  const [experiments, writing] = await Promise.all([
    getPublishedCollection('experiments'),
    getPublishedCollection('writing'),
  ]);
  const paths = [
    ...staticPages,
    ...experiments.map(({ id }) => `/experiments/${id}/`),
    ...writing.map(({ id }) => `/writing/${id}/`),
  ];
  const urls = paths.map((path) => `  <url><loc>${escapeXml(new URL(path, site).href)}</loc></url>`);

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
