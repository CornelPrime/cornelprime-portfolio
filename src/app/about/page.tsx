import type { Metadata } from 'next';
import { Container, Prose, Section } from '@cornelprime/ui';
import { absolute } from '@/lib/env';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Engineering Manager and Software Architect in Abuja. Physics graduate turned backend engineer, then lead, then Director of Technology.',
  alternates: { canonical: '/about' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Ifoghale Cornelius',
  jobTitle: 'Engineering Manager',
  address: { '@type': 'PostalAddress', addressLocality: 'Abuja', addressCountry: 'NG' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Benin' },
  knowsAbout: [
    'Software architecture', 'Distributed systems', 'Backend engineering',
    'Cloud infrastructure', 'Engineering management',
  ],
  url: absolute('/about'),
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Section>
        <Container width="prose">
          <h1 className="font-display text-[length:var(--text-display-lg)] tracking-tight">About</h1>

          <Prose className="mt-8">
            <p>
              I am an Engineering Manager and Software Architect based in Abuja. I spend most
              of my time on the parts of a system that are expensive to get wrong: the data
              model, the service boundaries, the deployment path, and the people who have to
              operate all three at two in the morning.
            </p>
            <h2>The arc</h2>
            <p>
              I read Industrial Physics at the University of Benin, which taught me to model
              a problem before reaching for a tool — a habit that turned out to matter more
              than any framework I have since learned.
            </p>
            <p>
              From there: backend engineer, then Backend Lead at Sun-Dimension, then Director
              of Technology at SeamHealth Innovations, then Senior Backend Engineer at Muveta
              working on video streaming, and now Engineering Manager at Xchangebox in
              FinTech. Each move traded some hands-on time for more leverage over what
              actually gets built.
            </p>
            <h2>What I am good at</h2>
            <p>
              Designing systems that survive contact with production. Turning a vague business
              requirement into an architecture with named trade-offs. Building the CI/CD and
              infrastructure practice around a team so that releasing stops being an event.
              Growing engineers into people who no longer need me.
            </p>
            <h2>What I am not</h2>
            <p>
              I am not a designer, and I am not the person you want writing your marketing
              copy. I am also sceptical of architecture that is more sophisticated than the
              problem requires — most systems need Postgres and a clear head, not a mesh.
            </p>
          </Prose>

          <p className="mt-10 rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] p-5 text-[0.875rem] text-[var(--fg-muted)]">
            This page is a first draft written from your CV. Replace it with your own words —
            see <code className="font-mono">cornelprime-docs/11-content-plan.md</code>.
          </p>
        </Container>
      </Section>
    </>
  );
}
