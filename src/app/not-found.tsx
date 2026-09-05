import Link from 'next/link';
import { Button, Container, Section } from '@cornelprime/ui';

export default function NotFound() {
  return (
    <Section spacing="lg">
      <Container width="prose" className="text-center">
        <p className="font-mono text-[0.8125rem] text-[var(--fg-muted)]">404</p>
        <h1 className="mt-3 font-display text-[length:var(--text-display-lg)] tracking-tight">
          That page doesn&rsquo;t exist
        </h1>
        <p className="mt-4 text-[var(--fg-muted)]">
          The link may be out of date. Published posts keep their URLs — if one moved, a
          redirect should have brought you here anyway, so this is probably a typo.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild><Link href="/">Home</Link></Button>
          <Button asChild variant="secondary"><Link href="/writing">Writing</Link></Button>
        </div>
      </Container>
    </Section>
  );
}
