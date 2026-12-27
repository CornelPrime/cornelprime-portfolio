import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Diagram } from '@/components/diagram';
import { Pulls } from '@/components/pulls';
import { period } from '@/content/person';
import { findWork, work } from '@/content/work';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = (): { slug: string }[] => work.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const w = findWork((await params).slug);
  if (!w) return {};
  return { title: w.title, description: w.summary, alternates: { canonical: `/work/${w.slug}` } };
}

export default async function DesignNotes({ params }: Props) {
  const w = findWork((await params).slug);
  if (!w) notFound();
  const next = work[(work.indexOf(w) + 1) % work.length]!;

  return (
    <article className="page">
      <header className="wrap">
        <h1>{w.title}</h1>
        <p className="lead">{w.summary}</p>
        <p className="system-meta">{w.role}{w.org !== 'Independent' && `, ${w.org}`}, {period(w)}</p>
        <p><code>{w.stack.join(', ')}</code></p>
      </header>

      <section className="wrap">
        <h2 className="vh">Architecture</h2>
        <Diagram diagram={w.diagram} />
        <ol className="walk">
          {w.walk.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.body}</p></li>)}
        </ol>
      </section>

      <section className="wrap split">
        <h2>Problem</h2>
        <div className="prose">{w.problem.map((p) => <p key={p}>{p}</p>)}</div>
      </section>

      <section className="wrap split">
        <h2>Decisions</h2>
        <div className="decisions">
          {w.decisions.map((d) => (
            <div key={d.choice}>
              <h3>{d.choice}</h3>
              <dl>
                <div><dt>Instead of</dt><dd>{d.instead}</dd></div>
                <div><dt>Because</dt><dd>{d.why}</dd></div>
                <div><dt>Cost</dt><dd>{d.cost}</dd></div>
              </dl>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap split">
        <h2>My part</h2>
        <ul className="list">{w.did.map((d) => <li key={d}>{d}</li>)}</ul>
      </section>

      {w.slug === 'opencrvs-nigeria' && (
        <section className="wrap split">
          <h2>Merged code</h2>
          <div><Pulls /></div>
        </section>
      )}

      <p className="wrap next">Next: <Link href={`/work/${next.slug}`}>{next.title}</Link></p>
    </article>
  );
}
