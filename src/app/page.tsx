import type { Metadata } from 'next';
import { Chip, Piece } from '@/components/iso';
import { Pulls } from '@/components/pulls';
import { CV_FILE } from '@/components/site';
import { openSource } from '@/content/open-source';
import { person, skills } from '@/content/person';
import { findWork, work } from '@/content/work';
import { siteUrl } from '@/lib/env';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: person.name,
  jobTitle: person.role,
  url: siteUrl,
  sameAs: [person.github, person.linkedin],
  address: { '@type': 'PostalAddress', addressLocality: 'Abuja', addressCountry: 'NG' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Benin' },
};

/** Principles worth saying up front, each taken from the project where it mattered most. */
const HOW = [['payrep-core-banking', 0], ['seamhealth-delivery', 2], ['opencrvs-nigeria', 1]] as const;

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="hero">
        <Chip colours={work.map((w) => w.colour)} />
        <div className="wrap">
          <h1>I design backend systems and lead the teams that run them.</h1>
          <div className="hero-row">
            <p className="lead">
              {person.name}, Engineering Manager at Xchangebox in Abuja. Banking, trade finance, healthcare, video and civil
              registration.
            </p>
            <p className="actions">
              <a className="btn" href={CV_FILE} download>Download CV</a>
              <a className="btn btn-line" href={`mailto:${person.email}`}>Email me</a>
            </p>
          </div>
        </div>
      </section>

      <section className="wrap" id="work">
        <h2>Selected work</h2>
        <div className="cards">
          {work.map((w) => (
            <article className="card tint" key={w.slug} style={{ '--c': w.colour } as React.CSSProperties}>
              <Piece icon={w.icon} name={w.slug} />
              {/* A plain link: the browser then carries the piece from this page to the next. */}
              <h3><a href={`/work/${w.slug}`}>{w.name}</a></h3>
              <p className="kind">{w.kind}</p>
              <p>{w.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap">
        <h2>How I work</h2>
        <div className="how">
          {HOW.map(([slug, i]) => {
            const w = findWork(slug)!;
            const p = w.principles[i]!;
            return (
              <div key={slug} style={{ '--c': w.colour } as React.CSSProperties}>
                <h3>{p.title}</h3>
                <p>{p.why}</p>
                <p><b>The cost:</b> {p.cost}</p>
                <p>See <a href={`/work/${slug}`}>{w.name}</a></p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="wrap" id="code">
        <div className="panel split">
          <div>
            <h2><span className="big">{openSource.merged}</span> pull requests merged into OpenCRVS</h2>
            <p>
              OpenCRVS is the open source system governments use to register births and deaths. I also configured it for
              Nigeria.
            </p>
            <p><a href="/work/opencrvs-nigeria">About the Nigeria project</a></p>
          </div>
          <div><Pulls /></div>
        </div>
      </section>

      <section className="wrap" id="stack">
        <h2>What I work with</h2>
        <dl className="stack">
          {skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </section>

      <section className="wrap split" id="site">
        <h2>This site is part of the work</h2>
        <dl className="does">
          <div><dt>Private</dt><dd>No cookies, no analytics, and nothing loaded from anyone else’s servers. The browser is told to block it.</dd></div>
          <div><dt>Light</dt><dd>Plain files with no server behind them. The build fails if a page ships more than 120 kB of script.</dd></div>
          <div><dt>Drawn in code</dt><dd>Every illustration is code, not an image file, so it stays sharp at any size and downloads with the page.</dd></div>
          <div><dt>For everyone</dt><dd>Works by keyboard, on a phone, and for people who prefer less motion.</dd></div>
        </dl>
      </section>
    </>
  );
}
