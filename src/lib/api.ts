import { apiBase, env } from './env';

export interface PageMeta {
  page: number; limit: number; total: number;
  totalPages: number; hasNext: boolean; hasPrev: boolean;
}

export interface MediaAsset {
  id: string; storageKey: string; alt: string | null;
  blurDataUrl: string | null; width: number | null; height: number | null;
}

export interface PostSummary {
  id: string; title: string; slug: string; excerpt: string;
  readingMinutes: number; publishedAt: string | null; featured: boolean;
  sites: string[]; viewCount: number; status: string;
  cover: MediaAsset | null;
  tags: { name: string; slug: string }[];
  author: { name: string };
}

export interface Post extends Omit<PostSummary, 'author'> {
  contentHtml: string;
  seoTitle: string | null;
  seoDescription: string | null;
  canonicalUrl: string | null;
  author: { name: string; bio: string | null; avatar: { storageKey: string } | null };
}

export interface Tag { name: string; slug: string; color: string | null; postCount: number }

export class ApiError extends Error {
  constructor(readonly status: number, message: string, readonly requestId?: string) {
    super(message);
    this.name = 'ApiError';
  }
}

interface Envelope<T> { data: T; meta?: PageMeta }

async function get<T>(
  path: string,
  { revalidate = 60, tags }: { revalidate?: number; tags?: string[] } = {},
): Promise<Envelope<T>> {
  const res = await fetch(`${apiBase}/api/v1${path}`, {
    headers: { Accept: 'application/json' },
    next: { revalidate, tags },
  });

  if (!res.ok) {
    let message = res.statusText;
    let requestId: string | undefined;
    try {
      const body = (await res.json()) as { error?: { message?: string; requestId?: string } };
      message = body.error?.message ?? message;
      requestId = body.error?.requestId;
    } catch {
      /* non-JSON error body — the status is what matters */
    }
    throw new ApiError(res.status, message, requestId);
  }
  return (await res.json()) as Envelope<T>;
}

const SITE = env.NEXT_PUBLIC_SITE_KEY;

export const api = {
  posts: {
    list(params: { page?: number; limit?: number; tag?: string; featured?: boolean } = {}) {
      const q = new URLSearchParams({ site: SITE });
      if (params.page) q.set('page', String(params.page));
      if (params.limit) q.set('limit', String(params.limit));
      if (params.tag) q.set('tag', params.tag);
      if (params.featured !== undefined) q.set('featured', String(params.featured));
      return get<PostSummary[]>(`/posts?${q.toString()}`, { tags: ['posts'] });
    },

    async bySlug(slug: string) {
      const { data } = await get<Post>(`/posts/${encodeURIComponent(slug)}?site=${SITE}`, {
        tags: ['posts', `post:${slug}`],
      });
      return data;
    },

    async related(slug: string, limit = 3) {
      const { data } = await get<PostSummary[]>(
        `/posts/${encodeURIComponent(slug)}/related?limit=${limit}`,
        { tags: ['posts'] },
      );
      return data;
    },
  },

  redirects: {
    /** Resolve a stale path before rendering a 404. Returns null when there is none. */
    async resolve(path: string): Promise<{ toPath: string; statusCode: number } | null> {
      try {
        const { data } = await get<{ toPath: string; statusCode: number }>(
          `/redirects/resolve?path=${encodeURIComponent(path)}`,
          { tags: ['redirects'] },
        );
        return data;
      } catch (e) {
        if (e instanceof ApiError && e.status === 404) return null;
        throw e;
      }
    },
  },

  tags: {
    async list() {
      const { data } = await get<Tag[]>(`/tags?site=${SITE}`, { tags: ['posts'] });
      return data;
    },
  },
};

/** A failed API call should degrade one section, never blank the whole page. */
export async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (e) {
    console.error('[api]', e instanceof Error ? e.message : e);
    return fallback;
  }
}
