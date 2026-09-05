import { revalidatePath, revalidateTag } from 'next/cache';
import { createRevalidateHandler } from '@cornelprime/ui/server';

/**
 * Called by the API when content is published, so a post is live in ~2 seconds
 * without a rebuild. The handler is shared; Next's cache functions are injected
 * so the shared module stays free of a next/cache dependency.
 */
export const POST = createRevalidateHandler({ revalidateTag, revalidatePath });
