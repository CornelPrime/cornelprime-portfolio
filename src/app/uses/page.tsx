import type { Metadata } from 'next';
import { Container, Prose, Section } from '@cornelprime/ui';

export const metadata: Metadata = {
  title: 'Uses',
  description: 'The editor, terminal, machine and services I actually use.',
  alternates: { canonical: '/uses' },
};

export default function UsesPage() {
  return (
    <Section>
      <Container width="prose">
        <h1 className="font-display text-[length:var(--text-display-lg)] tracking-tight">Uses</h1>
        <Prose className="mt-8">
          <p>Tools I actually reach for, rather than tools I admire from a distance.</p>
          <h2>Editor and terminal</h2>
          <p>VS Code. zsh. Docker Desktop for local stacks.</p>
          <h2>Backend</h2>
          <p>NestJS and TypeScript by default. Spring Boot when the team is Java. PostgreSQL for almost everything, Redis for the rest.</p>
          <h2>Infrastructure</h2>
          <p>Docker Compose on a single droplet until it genuinely hurts. Nginx in front. Jenkins or GitHub Actions for CI.</p>
        </Prose>
        <p className="mt-10 rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] p-5 text-[0.875rem] text-[var(--fg-muted)]">
          Placeholder — fill this with your real setup. It takes twenty minutes and pulls
          disproportionate organic traffic.
        </p>
      </Container>
    </Section>
  );
}
