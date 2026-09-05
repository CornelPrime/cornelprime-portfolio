import type { Metadata } from 'next';
import { Container, EmptyState, Section } from '@cornelprime/ui';

export const metadata: Metadata = {
  title: 'CV',
  description: 'Curriculum vitae — generated from the same records that power the case studies.',
  alternates: { canonical: '/cv' },
};

export default function CvPage() {
  return (
    <Section>
      <Container width="prose">
        <h1 className="font-display text-[length:var(--text-display-lg)] tracking-tight">CV</h1>
        <p className="mt-3 text-[var(--fg-muted)]">
          Rendered from the same database records as the case studies, so the site and the CV
          cannot disagree.
        </p>
        <EmptyState
          className="mt-12"
          title="CV endpoint not built yet"
          description="This page renders GET /api/v1/cv once the experience records are entered. The PDF download hits /api/v1/cv/pdf."
        />
      </Container>
    </Section>
  );
}
