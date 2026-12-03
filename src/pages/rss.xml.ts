import type { APIRoute } from 'astro';
import { getPublishedCollection } from '../lib/published-content';
import { escapeXml } from '../lib/xml';

export const GET: APIRoute = async ({ site }) => {
  const [experiments, writing] = await Promise.all([
    getPublishedCollection('experiments'),
    getPublishedCollection('writing'),
  ]);
  const entries = [...experiments, ...writing]
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  const home = escapeXml(new URL('/', site).href);
  const feed = escapeXml(new URL('/rss.xml', site).href);
  const items = entries.map(({ collection, id, data }) => {
    const url = escapeXml(new URL(`/${collection}/${id}/`, site).href);
    return `    <item>
      <title>${escapeXml(data.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(data.summary)}</description>
      <pubDate>${data.date.toUTCString()}</pubDate>
      <category>${escapeXml(data.category)}</category>
    </item>`;
  });

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Yitae Jeong — Experiments &amp; Writing</title>
    <link>${home}</link>
    <description>Research experiments, technical writing, and Graph Interviews by Yitae Jeong.</description>
    <atom:link href="${feed}" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>
`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
