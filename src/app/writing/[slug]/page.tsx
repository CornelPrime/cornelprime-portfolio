import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { Badge, Container, Prose, Section } from '@cornelprime/ui';
import { api, ApiError, safe, type PostSummary } from '@/lib/api';
import { absolute } from '@/lib/env';
import { PostCard } from '@/components/post-card';

export const revalidate = 60;
export const dynamicParams = true;

const WAT = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Lagos',
});

async function load(slug: string) {
  try {
    return await api.posts.bySlug(slug);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null;
    throw e;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await load(slug);
  if (!post) return { title: 'Not found', robots: { index: false, follow: false } };

  const title = post.seoTitle ?? post.title;
  const description = post.seoDescription ?? post.excerpt;

  return {
    title,
    description,
    alternates: { canonical: post.canonicalUrl ?? absolute(`/writing/${post.slug}`) },
    openGraph: {
      type: 'article',
      title,
      description,
      url: absolute(`/writing/${post.slug}`),
      publishedTime: post.publishedAt ?? undefined,
      authors: [post.author.name],
      tags: post.tags.map((t) => t.name),
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await load(slug);

  if (!post) {
    // A published slug that changed leaves a redirect record behind, so an
    // inbound link from before the rename still lands correctly.
    const redirect = await safe(() => api.redirects.resolve(`/writing/${slug}`), null);
    if (redirect) permanentRedirect(redirect.toPath);
    notFound();
  }

  const related = await safe(() => api.posts.related(slug, 3), [] as PostSummary[]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: { '@type': 'Person', name: post.author.name },
    mainEntityOfPage: absolute(`/writing/${post.slug}`),
    keywords: post.tags.map((t) => t.name).join(', '),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Section spacing="sm">
        <Container width="prose">
          <Link href="/writing" className="text-[0.8125rem] text-[var(--fg-muted)] hover:text-[var(--fg)]">
            ← Writing
          </Link>

          <h1 className="mt-6 font-display text-[length:var(--text-h1)] leading-[1.1] tracking-tight">
            {post.title}
          </h1>

          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8125rem] text-[var(--fg-muted)]">
            {post.publishedAt && (
              <time dateTime={post.publishedAt}>{WAT.format(new Date(post.publishedAt))}</time>
            )}
            <span aria-hidden="true">·</span>
            <span>{post.readingMinutes} min read</span>
            <span aria-hidden="true">·</span>
            <span>{post.author.name}</span>
          </p>

          {post.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <Link key={t.slug} href={`/writing?tag=${t.slug}`}>
                  <Badge tone="neutral">{t.name}</Badge>
                </Link>
              ))}
            </div>
          )}

          <hr className="my-10 border-0 border-t border-[var(--border)]" />

          <Prose html={post.contentHtml} />
        </Container>
      </Section>

      {related.length > 0 && (
        <Section spacing="sm" className="border-t border-[var(--border)]">
          <Container width="prose">
            <h2 className="font-display text-[length:var(--text-h2)]">Related</h2>
            <div className="mt-6 grid gap-8 sm:grid-cols-2">
              {related.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          </Container>
        </Section>
      )}
    </>
  );
}
