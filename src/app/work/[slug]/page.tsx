import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Piece } from '@/components/iso';
import { Overview } from '@/components/overview';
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

export default async function Project({ params }: Props) {
  const w = findWork((await params).slug);
  if (!w) notFound();
  const next = work[(work.indexOf(w) + 1) % work.length]!;

  return (
    <article className="notes" style={{ '--c': w.colour } as React.CSSProperties}>
      <header className="tint">
        <div className="wrap">
          <div>
            <h1>{w.name}</h1>
            <p className="kind">{w.kind}</p>
            <p className="lead">{w.summary}</p>
          </div>
          <Piece icon={w.icon} name={w.slug} />
        </div>
      </header>

      <dl className="wrap facts">
        <div><dt>Role</dt><dd>{w.role}{w.org !== 'Independent' && `, ${w.org}`}</dd></div>
        <div><dt>When</dt><dd>{period(w)}</dd></div>
        <div><dt>Built with</dt><dd>{w.stack.join(', ')}</dd></div>
      </dl>

      <section className="wrap split">
        <h2>The problem</h2>
        <div className="problem">{w.problem.map((p) => <p key={p}>{p}</p>)}</div>
      </section>

      <section className="wrap">
        <h2 className="vh">Diagram</h2>
        <Overview work={w} />
      </section>

      <section className="wrap split">
        <h2>What it does</h2>
        <dl className="does">{w.does.map((d) => <div key={d.title}><dt>{d.title}</dt><dd>{d.body}</dd></div>)}</dl>
      </section>

      <section className="wrap">
        <div className="panel">
          <h2>What guided the work</h2>
          <div className="principles">
            {w.principles.map((d) => (
              <div key={d.title}>
                <h3>{d.title}</h3>
                <p>{d.why}</p>
                <p><b>The cost:</b> {d.cost}</p>
              </div>
            ))}
          </div>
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

      <a className="wrap next" href={`/work/${next.slug}`} style={{ '--c': next.colour } as React.CSSProperties}>
        <span className="tint">
          <span><span>Next project</span><b>{next.name}</b></span>
          <Piece icon={next.icon} />
        </span>
      </a>
    </article>
  );
}
