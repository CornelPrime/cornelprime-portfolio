import Link from 'next/link';
import type { PostSummary } from '@cornelprime/ui/site';

const WAT = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Lagos',
});

/** `basePath` is the only difference between the two sites' post cards. */
export function PostCard({ post, basePath = '/writing' }: { post: PostSummary; basePath?: string }) {
  return (
    <article className="group flex flex-col gap-2">
      <Link href={`${basePath}/${post.slug}`} className="rounded-[var(--radius-md)]">
        <h3 className="font-display text-[length:var(--text-h3)] leading-snug transition-colors group-hover:text-[var(--accent)]">
          {post.title}
        </h3>
      </Link>
      <p className="text-[0.9rem] leading-relaxed text-[var(--fg-muted)]">{post.excerpt}</p>
      <p className="mt-1 text-[0.75rem] text-[var(--fg-muted)]">
        {post.publishedAt && (
          <time dateTime={post.publishedAt}>{WAT.format(new Date(post.publishedAt))}</time>
        )}
        {post.publishedAt && ' · '}
        {post.readingMinutes} min read
      </p>
    </article>
  );
}
