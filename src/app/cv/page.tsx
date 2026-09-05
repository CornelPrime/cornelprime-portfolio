import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge, Container, EmptyState, Section, formatPeriod } from '@cornelprime/ui';
import { api, safe, type Cv } from '@/lib/api';
import { PrintButton } from '@/components/print-button';
import { absolute } from '@/lib/env';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'CV',
  description:
    'Curriculum vitae — assembled from the same records that power the case studies, so the site and the CV cannot disagree.',
  alternates: { canonical: '/cv' },
};

const YEAR = new Intl.DateTimeFormat('en-GB', { year: 'numeric', timeZone: 'Africa/Lagos' });

export default async function CvPage() {
  const cv = await safe(() => api.cv.get(), null as Cv | null);

  if (!cv || cv.experience.length === 0) {
    return (
      <Section>
        <Container width="prose">
          <h1 className="font-display text-[length:var(--text-display-lg)] tracking-tight">CV</h1>
          <EmptyState
            className="mt-10"
            title="No experience records yet"
            description="The CV renders from experience, education and certification records entered in the admin dashboard."
          />
        </Container>
      </Section>
    );
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: cv.profile.name,
    description: cv.profile.summary,
    url: absolute('/cv'),
    knowsAbout: cv.stack,
    hasCredential: cv.certifications.map((c) => ({
      '@type': 'EducationalOccupationalCredential',
      name: c.name,
      recognizedBy: { '@type': 'Organization', name: c.issuer },
    })),
    alumniOf: cv.education.map((e) => ({
      '@type': 'CollegeOrUniversity', name: e.institution,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Section spacing="sm">
        <Container width="prose">
          <div className="flex flex-wrap items-end justify-between gap-4 print:block">
            <div>
              <h1 className="font-display text-[length:var(--text-display-lg)] tracking-tight">
                {cv.profile.name ?? 'CV'}
              </h1>
              {cv.profile.yearsExperience !== null && (
                <p className="mt-2 text-[var(--fg-muted)]">
                  {cv.profile.yearsExperience}+ years across{' '}
                  {new Set(cv.experience.map((e) => e.domain).filter(Boolean)).size} domains
                </p>
              )}
            </div>
            {/* Printing is how a CV actually reaches a recruiter's inbox. */}
            <PrintButton />
          </div>

          {cv.profile.summary && (
            <p className="mt-6 text-[length:var(--text-body-lg)] leading-relaxed">
              {cv.profile.summary}
            </p>
          )}

          <section className="mt-14">
            <h2 className="font-display text-[length:var(--text-h2)] tracking-tight">Experience</h2>
            <div className="mt-8 flex flex-col gap-10">
              {cv.experience.map((role) => (
                <article key={role.id} className="break-inside-avoid">
                  <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-[length:var(--text-h3)]">
                      {role.title}
                      <span className="font-sans font-normal text-[var(--fg-muted)]"> · </span>
                      {role.companyUrl ? (
                        <a href={role.companyUrl} className="text-[var(--accent)] hover:underline">
                          {role.company}
                        </a>
                      ) : (
                        role.company
                      )}
                    </h3>
                    <p className="font-mono text-[0.75rem] text-[var(--fg-muted)]">
                      {formatPeriod(role.startDate, role.endDate)}
                    </p>
                  </header>

                  {role.location && (
                    <p className="mt-0.5 text-[0.8125rem] text-[var(--fg-muted)]">
                      {role.location}
                      {role.domain && ` · ${role.domain}`}
                    </p>
                  )}

                  <p className="mt-3 leading-relaxed text-[var(--fg-muted)]">{role.summary}</p>

                  {role.highlights.length > 0 && (
                    <ul className="mt-3 space-y-1.5">
                      {role.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-[0.9375rem] leading-relaxed">
                          <span aria-hidden="true" className="mt-[0.5rem] size-1 shrink-0 rounded-full bg-[var(--highlight)]" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}

                  {role.caseStudies.length > 0 && (
                    <div className="mt-4 rounded-[var(--radius-md)] border border-[var(--border)] p-3">
                      <p className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                        Written up in detail
                      </p>
                      <ul className="mt-1.5 space-y-1">
                        {role.caseStudies.map((c) => (
                          <li key={c.slug} className="text-[0.875rem]">
                            <Link href={`/work/${c.slug}`} className="text-[var(--accent)] hover:underline">
                              {c.title}
                            </Link>
                            <span className="text-[var(--fg-muted)]"> — {c.outcomeHeadline}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {role.techStack.length > 0 && (
                    <p className="mt-3 font-mono text-[0.7rem] text-[var(--fg-muted)]">
                      {role.techStack.join(' · ')}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </section>

          {cv.education.length > 0 && (
            <section className="mt-14">
              <h2 className="font-display text-[length:var(--text-h2)] tracking-tight">Education</h2>
              <ul className="mt-6 space-y-4">
                {cv.education.map((e) => (
                  <li key={e.id} className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <span>
                      <span className="font-medium">
                        {e.qualification}
                        {e.field && `, ${e.field}`}
                      </span>
                      <span className="text-[var(--fg-muted)]"> · {e.institution}</span>
                      {e.grade && (
                        <span className="text-[var(--fg-muted)]"> · {e.grade}</span>
                      )}
                    </span>
                    {e.endYear && (
                      <span className="font-mono text-[0.75rem] text-[var(--fg-muted)]">{e.endYear}</span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {cv.certifications.length > 0 && (
            <section className="mt-14">
              <h2 className="font-display text-[length:var(--text-h2)] tracking-tight">
                Certifications
              </h2>
              <ul className="mt-6 space-y-3">
                {cv.certifications.map((c) => (
                  <li key={c.id} className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <span>
                      {c.credentialUrl ? (
                        <a href={c.credentialUrl} className="font-medium text-[var(--accent)] hover:underline">
                          {c.name}
                        </a>
                      ) : (
                        <span className="font-medium">{c.name}</span>
                      )}
                      <span className="text-[var(--fg-muted)]"> · {c.issuer}</span>
                    </span>
                    {c.issuedAt && (
                      <span className="font-mono text-[0.75rem] text-[var(--fg-muted)]">
                        {YEAR.format(new Date(c.issuedAt))}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-14">
            <h2 className="font-display text-[length:var(--text-h2)] tracking-tight">Stack</h2>
            <p className="mt-2 text-[0.8125rem] text-[var(--fg-muted)]">
              Derived from the roles above — nothing here is claimed without a role behind it.
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {cv.stack.map((t) => (
                <Badge key={t} tone="neutral">{t}</Badge>
              ))}
            </div>
          </section>
        </Container>
      </Section>
    </>
  );
}
