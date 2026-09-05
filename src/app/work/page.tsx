import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge, Container, EmptyState, Section, formatPeriod } from '@cornelprime/ui';
import { api, safe, type CaseStudySummary, type CaseStudyDomain } from '@/lib/api';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Work',
  description: 'Case studies: the problem, the constraints, the architecture, the decisions and what they cost.',
  alternates: { canonical: '/work' },
};

export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ domain?: string }>;
}) {
  const { domain } = await searchParams;

  const [{ data: studies }, domains] = await Promise.all([
    safe(() => api.caseStudies.list({ domain, limit: 24 }), { data: [] as CaseStudySummary[] }),
    safe(() => api.caseStudies.domains(), [] as CaseStudyDomain[]),
  ]);

  return (
    <Section>
      <Container>
        <h1 className="font-display text-[length:var(--text-display-lg)] tracking-tight">Work</h1>
        <p className="mt-4 max-w-2xl text-[length:var(--text-body-lg)] text-[var(--fg-muted)]">
          Each one states the business situation, the real constraints, the architecture, the decisions with their alternatives, and what I would do differently.
        </p>

        {domains.length > 1 && (
          <nav aria-label="Filter by domain" className="mt-8 flex flex-wrap gap-2">
            <Link
              href="/work"
              aria-current={!domain ? 'page' : undefined}
              className={`rounded-full border px-3 py-1 text-[0.8125rem] transition-colors ${
                !domain
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
            >
              All
            </Link>
            {domains.map((d) => (
              <Link
                key={d.domain}
                href={`/work?domain=${encodeURIComponent(d.domain)}`}
                aria-current={domain === d.domain ? 'page' : undefined}
                className={`rounded-full border px-3 py-1 text-[0.8125rem] transition-colors ${
                  domain === d.domain
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
                }`}
              >
                {d.domain}
                <span className="ml-1.5 opacity-60">{d.count}</span>
              </Link>
            ))}
          </nav>
        )}

        {studies.length === 0 ? (
          <EmptyState
            className="mt-12"
            title={domain ? `No published work in ${domain}` : 'No case studies published yet'}
            description={
              domain
                ? 'Try another domain, or view all work.'
                : 'Case studies are written in the admin dashboard and appear here once published.'
            }
          />
        ) : (
          <div className="mt-12 flex flex-col gap-px overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--border)]">
            {studies.map((study) => (
              <Link
                key={study.id}
                href={`/work/${study.slug}`}
                className="group bg-[var(--bg)] p-6 transition-colors hover:bg-[var(--bg-raised)] sm:p-8"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.75rem] text-[var(--fg-muted)]">
                  <span className="font-medium text-[var(--highlight)]">{study.domain}</span>
                  <span aria-hidden="true">·</span>
                  <span>{study.client}</span>
                  <span aria-hidden="true">·</span>
                  <span>{study.role}</span>
                  <span aria-hidden="true">·</span>
                  <span>{formatPeriod(study.periodStart, study.periodEnd)}</span>
                </div>

                <h2 className="mt-3 font-display text-[length:var(--text-h2)] leading-snug tracking-tight transition-colors group-hover:text-[var(--accent)]">
                  {study.title}
                </h2>
                <p className="mt-2 max-w-3xl text-[0.9375rem] leading-relaxed text-[var(--fg-muted)]">
                  {study.summary}
                </p>
                <p className="mt-3 text-[0.9375rem] font-medium">{study.outcomeHeadline}</p>

                {study.techStack.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {study.techStack.slice(0, 6).map((t) => (
                      <Badge key={t} tone="neutral" size="sm">{t}</Badge>
                    ))}
                  </div>
                )}
              </Link>
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
