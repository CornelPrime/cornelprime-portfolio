import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="wrap page">
      <h1>That page isn’t here.</h1>
      <p className="lead">The address may have changed. <Link href="/">Everything starts from the front page</Link>.</p>
    </section>
  );
}
