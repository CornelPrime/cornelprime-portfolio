import type { Metadata } from 'next';
import { Chip, Field, Piece, Scene, type Icon } from '@/components/iso';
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

const DO: [Icon, string, string][] = [
  ['team', 'Lead engineering teams', 'I plan and prioritise the work, hire and mentor engineers, manage performance, and set the standards a team works to. I’ve done it as Director of Technology at SeamHealth and now at Xchangebox.'],
  ['board', 'Set the architecture', 'I turn business and product requirements into system and API designs, and look for the risks to scale, security and reliability before they reach customers.'],
  ['code', 'Build the backend', 'I still write it: services and APIs, sign-in and permissions, and real-time features, in Node.js, Java and Python.'],
  ['browser', 'Keep it running', 'I design the cloud infrastructure, the release pipelines and the monitoring, and lead the investigation when something in production goes wrong.'],
];

/** Principles worth saying up front, each taken from the project where it mattered most. */
const HOW = [['payrep-core-banking', 0, 'swap'], ['seamhealth-delivery', 2, 'review'], ['opencrvs-nigeria', 1, 'share']] as const;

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
        <h2>What I do</h2>
        <ul className="do">
          {DO.map(([icon, title, body]) => (
            <li key={title}>
              <Piece icon={icon} small />
              <div><h3>{title}</h3><p>{body}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap">
        <h2>How I work</h2>
        <div className="how">
          {HOW.map(([slug, i, scene]) => {
            const w = findWork(slug)!;
            const p = w.principles[i]!;
            return (
              <article key={slug} className="tint" style={{ '--c': w.colour } as React.CSSProperties}>
                <Scene name={scene} />
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.why}</p>
                  <p><a href={`/work/${slug}`}>See it in {w.name}</a></p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="wrap" id="code">
        <div className="panel oss tint" style={{ '--c': findWork('opencrvs-nigeria')!.colour } as React.CSSProperties}>
          <div className="oss-top">
            <div>
              <h2><span className="big">{openSource.merged}</span> pull requests merged into OpenCRVS</h2>
              <p>
                The open source system governments use to register births and deaths. I also configured it for Nigeria.
              </p>
              <p><a href="/work/opencrvs-nigeria">About the Nigeria project</a></p>
            </div>
            <figure>
              <Field total={openSource.merged} raised={openSource.picks.map((p) => p.add)} />
              <figcaption>One block for each merge. The six below are raised, and taller where I added more code.</figcaption>
            </figure>
          </div>
          <Pulls />
        </div>
      </section>

      <section className="wrap" id="stack">
        <div className="title-row">
          <h2>What I work with</h2>
          <a href="/cv">Read the full CV</a>
        </div>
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
