import { z } from 'zod';

/**
 * Parsed at import time, so a bad configuration fails the BUILD rather than a
 * user request. Without this, a missing variable becomes the string "undefined"
 * inside a canonical URL and quietly poisons the sitemap. (ADR-006)
 */
const schema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url(),
  NEXT_PUBLIC_SITE_KEY: z.literal('PORTFOLIO'),
  NEXT_PUBLIC_API_URL: z.string().url(),
  NEXT_PUBLIC_COMPANY_URL: z.string().url(),
  NEXT_PUBLIC_PORTFOLIO_URL: z.string().url(),
  NEXT_PUBLIC_ANALYTICS_ENABLED: z.enum(['true', 'false']).default('false'),
});

// Next inlines NEXT_PUBLIC_* only when referenced statically — no dynamic access.
const parsed = schema.safeParse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_SITE_KEY: process.env.NEXT_PUBLIC_SITE_KEY,
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  NEXT_PUBLIC_COMPANY_URL: process.env.NEXT_PUBLIC_COMPANY_URL,
  NEXT_PUBLIC_PORTFOLIO_URL: process.env.NEXT_PUBLIC_PORTFOLIO_URL,
  NEXT_PUBLIC_ANALYTICS_ENABLED: process.env.NEXT_PUBLIC_ANALYTICS_ENABLED,
});

if (!parsed.success) {
  throw new Error(
    '\n✗ Invalid portfolio configuration:\n' +
      parsed.error.issues.map((i) => `  • ${i.path.join('.')}: ${i.message}`).join('\n') +
      '\n\nSee cornelprime-docs/15-configuration.md\n',
  );
}

export const env = parsed.data;

/** Server-side rendering talks to the API internally, so renders never leave the box. */
export const apiBase =
  typeof window === 'undefined'
    ? process.env.API_INTERNAL_URL ?? env.NEXT_PUBLIC_API_URL
    : env.NEXT_PUBLIC_API_URL;

export const siteUrl = env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '');
export const absolute = (path: string): string =>
  `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
