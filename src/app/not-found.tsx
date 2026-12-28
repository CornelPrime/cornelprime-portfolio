import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="mast mast-text tint">
      <div className="wrap">
        <div>
          <h1>That page isn’t here</h1>
          <p className="lead">The address may have changed. Everything can be reached from the front page.</p>
          <p className="actions">
            <a className="btn" href="/">Front page</a>
            <a className="btn btn-line" href="/#work">See the work</a>
          </p>
        </div>
      </div>
    </section>
  );
}
