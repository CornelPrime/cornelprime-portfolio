import { createSiteEnv } from '@cornelprime/ui/site';

/**
 * Shared factory, one literal difference per site. Parsed at import time so a
 * bad configuration fails the build, not a user request (ADR-006).
 *
 * The keys below must stay written out in full: Next inlines NEXT_PUBLIC_* only
 * where it sees a literal `process.env.NEXT_PUBLIC_X` reference, so any
 * indirection here silently yields undefined at build time.
 */
export const env = createSiteEnv({
  siteKey: 'PORTFOLIO',
  label: 'portfolio',
  values: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_SITE_KEY: process.env.NEXT_PUBLIC_SITE_KEY,
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_COMPANY_URL: process.env.NEXT_PUBLIC_COMPANY_URL,
    NEXT_PUBLIC_PORTFOLIO_URL: process.env.NEXT_PUBLIC_PORTFOLIO_URL,
    NEXT_PUBLIC_ANALYTICS_ENABLED: process.env.NEXT_PUBLIC_ANALYTICS_ENABLED,
    API_INTERNAL_URL: process.env.API_INTERNAL_URL,
  },
});

export const siteUrl = env.siteUrl;
export const absolute = env.absolute;
