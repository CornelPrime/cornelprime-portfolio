import { api, safe, type PostSummary } from '@/lib/api';
import { absolute, siteUrl } from '@/lib/env';

export const revalidate = 3600;

const escape = (s: string): string =>
  s.replace(/[<>&'"]/g, (c) =>
    ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c] ?? c,
  );

export async function GET() {
  const { data: posts } = await safe(
    () => api.posts.list({ limit: 50 }),
    { data: [] as PostSummary[] },
  );

  const items = posts
    .map(
      (p) => `    <item>
      <title>${escape(p.title)}</title>
      <link>${absolute(`/writing/${p.slug}`)}</link>
      <guid isPermaLink="true">${absolute(`/writing/${p.slug}`)}</guid>
      <description>${escape(p.excerpt)}</description>
      ${p.publishedAt ? `<pubDate>${new Date(p.publishedAt).toUTCString()}</pubDate>` : ''}
    </item>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Ifoghale Cornelius</title>
    <link>${siteUrl}</link>
    <description>Backend architecture, distributed systems and engineering leadership.</description>
    <language>en</language>
    <atom:link href="${absolute('/rss.xml')}" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}
