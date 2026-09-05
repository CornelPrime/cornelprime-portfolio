import type { MetadataRoute } from 'next';
import { api, safe, type PostSummary } from '@/lib/api';
import { absolute } from '@/lib/env';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = ['/', '/work', '/writing', '/about', '/cv', '/uses', '/contact'].map(
    (path) => ({
      url: absolute(path),
      lastModified: new Date(),
      changeFrequency: (path === '/' ? 'weekly' : 'monthly') as 'weekly' | 'monthly',
      priority: path === '/' ? 1 : 0.7,
    }),
  );

  const { data: posts } = await safe(
    () => api.posts.list({ limit: 100 }),
    { data: [] as PostSummary[] },
  );

  return [
    ...staticRoutes,
    ...posts.map((p) => ({
      url: absolute(`/writing/${p.slug}`),
      lastModified: p.publishedAt ? new Date(p.publishedAt) : new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
