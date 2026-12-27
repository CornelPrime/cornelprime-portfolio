import type { MetadataRoute } from 'next';
import { work } from '@/content/work';
import { absolute } from '@/lib/env';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/cv', ...work.map((w) => `/work/${w.slug}`)].map((p) => ({ url: absolute(p) }));
}
