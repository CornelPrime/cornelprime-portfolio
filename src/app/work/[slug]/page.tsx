import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import {
  Badge, Container, DecisionsTable, MetricsRow, Prose, Section, formatPeriod,
} from '@cornelprime/ui';
import { api, ApiError, safe, type AdjacentCaseStudies, type CaseStudySummary } from '@/lib/api';
import { absolute } from '@/lib/env';

export const revalidate = 60;

async function load(slug: string) {
  try {
    return await api.caseStudies.bySlug(slug);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null;
    throw e;
  }
}

export async function generateStaticParams() {
  const { data } = await safe(
    () => api.caseStudies.list({ limit: 50 }),
    { data: [] as CaseStudySummary[] },
  );
  return data.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = await load(slug);
  if (!study) return { title: 'Not found', robots: { index: false, follow: false } };

  const title = study.seoTitle ?? study.title;
  const description = study.seoDescription ?? study.summary;
  return {
    title,
    description,
    alternates: { canonical: absolute(`/work/${study.slug}`) },
    openGraph: { type: 'article', title, description, url: absolute(`/work/${study.slug}`) },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = await load(slug);

  if (!study) {
    // A renamed slug leaves a redirect behind, so old links keep working.
    const redirect = await safe(() => api.redirects.resolve(`/work/${slug}`), null);
    if (redirect) permanentRedirect(redirect.toPath);
    notFound();
  }

  const adjacent = await safe(
    () => api.caseStudies.adjacent(slug),
    { prev: null, next: null } as AdjacentCaseStudies,
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: study.title,
    description: study.summary,
    datePublished: study.publishedAt,
    author: { '@type': 'Person', name: study.author.name },
    about: study.domain,
    keywords: study.techStack.join(', '),
    mainEntityOfPage: absolute(`/work/${study.slug}`),
  };

  const sections = [
    { id: 'context', title: 'Context', html: study.contextHtml },
    { id: 'problem', title: 'The problem', html: study.problemHtml },
    { id: 'constraints', title: 'Constraints', html: study.constraintsHtml },
    { id: 'architecture', title: 'Architecture', html: study.architectureHtml },
  ].filter((s) => s.html?.trim());

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Section spacing="sm">
        <Container>
          <Link href="/work" className="text-[0.8125rem] text-[var(--fg-muted)] hover:text-[var(--fg)]">
            ← Work
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8125rem] text-[var(--fg-muted)]">
            <span className="font-medium text-[var(--highlight)]">{study.domain}</span>
            <span aria-hidden="true">·</span>
            <span>{study.client}</span>
            <span aria-hidden="true">·</span>
            <span>{study.role}</span>
            <span aria-hidden="true">·</span>
            <span>{formatPeriod(study.periodStart, study.periodEnd)}</span>
          </div>

          <h1 className="mt-4 max-w-4xl font-display text-[length:var(--text-display-lg)] leading-[1.06] tracking-tight">
            {study.title}
          </h1>
          <p className="mt-5 max-w-3xl text-[length:var(--text-body-lg)] leading-relaxed text-[var(--fg-muted)]">
            {study.summary}
          </p>
          <p className="mt-4 max-w-3xl border-l-2 border-[var(--highlight)] pl-4 text-[length:var(--text-body-lg)] font-medium">
            {study.outcomeHeadline}
          </p>

          {study.techStack.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-1.5">
              {study.techStack.map((t) => <Badge key={t} tone="neutral">{t}</Badge>)}
            </div>
          )}
        </Container>
      </Section>

      {study.metrics.length > 0 && (
        <Section spacing="sm">
          <Container>
            <h2 className="sr-only">Measured outcomes</h2>
            <MetricsRow metrics={study.metrics} />
          </Container>
        </Section>
      )}

      <Section spacing="sm" className="border-t border-[var(--border)]">
        <Container width="prose">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="mb-12">
              <h2 className="mb-4 font-display text-[length:var(--text-h2)] tracking-tight">
                {section.title}
              </h2>
              <Prose html={section.html} />
            </section>
          ))}
        </Container>
      </Section>

      {study.decisions.length > 0 && (
        <Section spacing="sm" className="border-t border-[var(--border)]">
          <Container>
            <h2 className="font-display text-[length:var(--text-h2)] tracking-tight">Decisions</h2>
            <p className="mt-2 max-w-2xl text-[0.9375rem] text-[var(--fg-muted)]">
              Every choice cost something. Naming the cost is what separates a decision from a guess.
            </p>
            <DecisionsTable decisions={study.decisions} className="mt-6" />
          </Container>
        </Section>
      )}

      {(study.outcomeHtml?.trim() || study.retrospectiveHtml?.trim()) && (
        <Section spacing="sm" className="border-t border-[var(--border)]">
          <Container width="prose">
            {study.outcomeHtml?.trim() && (
              <section className="mb-12">
                <h2 className="mb-4 font-display text-[length:var(--text-h2)] tracking-tight">Outcome</h2>
                <Prose html={study.outcomeHtml} />
              </section>
            )}
            {study.retrospectiveHtml?.trim() && (
              <section>
                <h2 className="mb-4 font-display text-[length:var(--text-h2)] tracking-tight">
                  What I&rsquo;d do differently
                </h2>
                <Prose html={study.retrospectiveHtml} />
              </section>
            )}
          </Container>
        </Section>
      )}

      {(adjacent.prev ?? adjacent.next) && (
        <Section spacing="sm" className="border-t border-[var(--border)]">
          <Container>
            <nav aria-label="More work" className="grid gap-6 sm:grid-cols-2">
              {adjacent.prev ? (
                <Link href={`/work/${adjacent.prev.slug}`} className="group">
                  <span className="text-[0.6875rem] uppercase tracking-[0.16em] text-[var(--fg-muted)]">Earlier</span>
                  <p className="mt-1 font-display text-[length:var(--text-h3)] group-hover:text-[var(--accent)]">
                    {adjacent.prev.title}
                  </p>
                </Link>
              ) : <span />}
              {adjacent.next && (
                <Link href={`/work/${adjacent.next.slug}`} className="group sm:text-right">
                  <span className="text-[0.6875rem] uppercase tracking-[0.16em] text-[var(--fg-muted)]">Later</span>
                  <p className="mt-1 font-display text-[length:var(--text-h3)] group-hover:text-[var(--accent)]">
                    {adjacent.next.title}
                  </p>
                </Link>
              )}
            </nav>
          </Container>
        </Section>
      )}
    </>
  );
}
