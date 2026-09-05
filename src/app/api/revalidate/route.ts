import { revalidateTag, revalidatePath } from 'next/cache';
import { NextResponse, type NextRequest } from 'next/server';
import { timingSafeEqual } from 'node:crypto';

/**
 * Called by the API when content is published, so a post is live in ~2 seconds
 * without a rebuild or a redeploy (04-architecture.md §5).
 */
export async function POST(req: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json({ error: 'Revalidation is not configured' }, { status: 500 });
  }

  const presented = req.headers.get('x-revalidate-secret') ?? '';
  // Constant-time: a length check first, since timingSafeEqual throws on a mismatch.
  const ok =
    presented.length === secret.length &&
    timingSafeEqual(Buffer.from(presented), Buffer.from(secret));
  if (!ok) {
    return NextResponse.json({ error: 'Unauthorised' }, { status: 401 });
  }

  const body = (await req.json().catch(() => ({}))) as { tags?: string[]; paths?: string[] };
  const tags = body.tags ?? ['posts'];
  const paths = body.paths ?? [];

  for (const tag of tags) revalidateTag(tag);
  for (const path of paths) revalidatePath(path);

  return NextResponse.json({ revalidated: { tags, paths }, at: new Date().toISOString() });
}
