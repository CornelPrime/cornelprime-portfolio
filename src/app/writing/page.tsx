import type { Metadata } from 'next';
import Link from 'next/link';
import { Container, EmptyState, Section } from '@cornelprime/ui';
import { api, safe, type PostSummary, type Tag } from '@/lib/api';
import { PostCard } from '@/components/post-card';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Writing',
  description:
    'Notes on backend architecture, distributed systems, DevOps practice and engineering leadership.',
  alternates: { canonical: '/writing' },
};

export default async function WritingPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string; page?: string }>;
}) {
  const { tag, page } = await searchParams;
  const current = Number(page ?? '1');

  const [{ data: posts, meta }, tags] = await Promise.all([
    safe(() => api.posts.list({ tag, page: current, limit: 12 }), {
      data: [] as PostSummary[],
      meta: undefined,
    }),
    safe(() => api.tags.list(), [] as Tag[]),
  ]);

  return (
    <Section>
      <Container>
        <h1 className="font-display text-[length:var(--text-display-lg)] tracking-tight">Writing</h1>
        <p className="mt-3 max-w-2xl text-[var(--fg-muted)]">
          Architecture decisions, things that broke, and what I would do differently.
        </p>

        {tags.length > 0 && (
          <nav aria-label="Filter by tag" className="mt-8 flex flex-wrap gap-2">
            <Link
              href="/writing"
              aria-current={!tag ? 'page' : undefined}
              className={`rounded-full border px-3 py-1 text-[0.8125rem] transition-colors ${
                !tag
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
            >
              All
            </Link>
            {tags.map((t) => (
              <Link
                key={t.slug}
                href={`/writing?tag=${t.slug}`}
                aria-current={tag === t.slug ? 'page' : undefined}
                className={`rounded-full border px-3 py-1 text-[0.8125rem] transition-colors ${
                  tag === t.slug
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
                }`}
              >
                {t.name}
                <span className="ml-1.5 opacity-60">{t.postCount}</span>
              </Link>
            ))}
          </nav>
        )}

        {posts.length === 0 ? (
          <EmptyState
            className="mt-12"
            title="Nothing published yet"
            description={
              tag
                ? `No posts tagged “${tag}” have been published. Try another tag.`
                : 'Posts appear here once they are published from the admin dashboard.'
            }
          />
        ) : (
          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}

        {meta && meta.totalPages > 1 && (
          <nav aria-label="Pagination" className="mt-14 flex items-center justify-between">
            {meta.hasPrev ? (
              <Link
                href={`/writing?${new URLSearchParams({ ...(tag ? { tag } : {}), page: String(current - 1) })}`}
                className="text-[0.9rem] text-[var(--accent)] hover:underline"
              >
                ← Newer
              </Link>
            ) : <span />}
            <span className="text-[0.8125rem] text-[var(--fg-muted)]">
              Page {meta.page} of {meta.totalPages}
            </span>
            {meta.hasNext ? (
              <Link
                href={`/writing?${new URLSearchParams({ ...(tag ? { tag } : {}), page: String(current + 1) })}`}
                className="text-[0.9rem] text-[var(--accent)] hover:underline"
              >
                Older →
              </Link>
            ) : <span />}
          </nav>
        )}
      </Container>
    </Section>
  );
}
