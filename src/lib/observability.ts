import * as Sentry from '@sentry/nextjs';
import { setErrorReporter } from '@cornelprime/ui/site';

/**
 * With no DSN this is entirely inert, so development and CI need no stubs.
 *
 * The reporter matters more than the SDK: `safe()` deliberately swallows a
 * failed API call so one broken section cannot blank the page — which means
 * that without reporting, a partial outage looks exactly like "nothing
 * published yet".
 */
export function initObservability(): void {
  const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
  if (!dsn) return;

  Sentry.init({
    dsn,
    environment: process.env.NEXT_PUBLIC_SENTRY_ENVIRONMENT ?? 'development',
    tracesSampleRate: 0.1,
    sendDefaultPii: false,
  });

  setErrorReporter((error, context) => {
    Sentry.withScope((scope) => {
      scope.setTag('app', 'portfolio');
      scope.setContext('degraded', context);
      Sentry.captureException(error);
    });
  });
}

// Runs on import, before any page renders.
initObservability();
