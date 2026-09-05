import type { Metadata } from 'next';
import { Container, EmptyState, Section } from '@cornelprime/ui';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Case studies: the problem, the constraints, the architecture, and what it cost.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <Section>
      <Container>
        <h1 className="font-display text-[length:var(--text-display-lg)] tracking-tight">Work</h1>
        <p className="mt-3 max-w-2xl text-[var(--fg-muted)]">
          Each case study covers the business situation, the real constraints, the
          architecture, the decisions with their alternatives, and what I would do
          differently.
        </p>
        <EmptyState
          className="mt-12"
          title="No case studies published yet"
          description="Case studies are written in the admin dashboard and appear here once published. The strongest candidates are Muveta (HLS streaming), SeamHealth (platform and CI/CD) and OpenCRVS."
        />
      </Container>
    </Section>
  );
}
