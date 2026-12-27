/**
 * The only reader of process.env. The value is optional: the site builds
 * from a clean checkout with no configuration at all.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:47090').replace(/\/$/, '');

export const absolute = (path: string): string => new URL(path, siteUrl).toString();
