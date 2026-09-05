import type { Metadata } from 'next';
import { Container, Section } from '@cornelprime/ui';
import { env } from '@/lib/env';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch about engineering leadership roles, architecture reviews or consulting.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <Section>
      <Container width="prose">
        <h1 className="font-display text-[length:var(--text-display-lg)] tracking-tight">Contact</h1>
        <p className="mt-4 text-[length:var(--text-body-lg)] leading-relaxed text-[var(--fg-muted)]">
          Open to Director and Head of Engineering conversations, architecture reviews, and
          selected consulting work. I reply within one business day.
        </p>

        <dl className="mt-10 grid gap-6 sm:grid-cols-2">
          <div>
            <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
              Email
            </dt>
            <dd className="mt-1">
              <a className="text-[var(--accent)] hover:underline" href="mailto:ifoghalecornelius@gmail.com">
                ifoghalecornelius@gmail.com
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
              Company
            </dt>
            <dd className="mt-1">
              <a className="text-[var(--accent)] hover:underline" href={env.NEXT_PUBLIC_COMPANY_URL}>
                Cornelprime Technologies
              </a>
            </dd>
          </div>
        </dl>

        <p className="mt-10 rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] p-5 text-[0.875rem] text-[var(--fg-muted)]">
          The contact form posts to <code className="font-mono">POST /api/v1/leads</code> — wired
          once the leads module lands. Confirm which email and phone should be public first
          (Q10).
        </p>
      </Container>
    </Section>
  );
}
