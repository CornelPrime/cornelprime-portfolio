import type { Metadata } from 'next';
import Link from 'next/link';
import { Diagram } from '@/components/diagram';
import { Pulls } from '@/components/pulls';
import { CV_FILE } from '@/components/site';
import { openSource } from '@/content/open-source';
import { period, person, roles, skills } from '@/content/person';
import { findWork, systems } from '@/content/work';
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

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="wrap hero">
        <h1>Software architect and engineering manager.</h1>
        <p className="lead">
          I’m {person.name}. I design backend systems, build the pipelines that ship them, and lead the teams that run them.
          Currently Engineering Manager at Xchangebox in Abuja.
        </p>
        <p className="actions">
          <a className="btn" href={CV_FILE} download>Download CV</a>
          <a className="btn btn-line" href={person.github} rel="me noopener">GitHub</a>
          <a className="btn btn-line" href={person.whatsapp} rel="noopener">Contact<span className="vh"> on WhatsApp</span></a>
        </p>
      </section>

      <section className="wrap" id="systems">
        <h2>Systems I’ve designed and led</h2>
        {systems.map((w) => (
          <article className="system" key={w.slug}>
            <div className="system-text">
              <h3>{w.title}</h3>
              <p>{w.summary}</p>
              <p className="system-meta">{w.org === 'Independent' ? 'Freelance' : w.org}, {period(w)}</p>
              <p><code>{w.stack.join(', ')}</code></p>
              <p><Link href={`/work/${w.slug}`}>Design notes<span className="vh"> for {w.title}</span></Link></p>
            </div>
            <Diagram diagram={w.diagram} />
          </article>
        ))}
      </section>

      <section className="wrap split" id="code">
        <div>
          <h2>Open source</h2>
          <p>
            {openSource.merged} pull requests merged into OpenCRVS, the civil registration system used by governments, between
            September and December 2022. I also configured it for Nigeria.
          </p>
          <p><Link href="/work/opencrvs-nigeria">Design notes<span className="vh"> for OpenCRVS</span></Link></p>
        </div>
        <div><Pulls /></div>
      </section>

      <section className="wrap split">
        <h2>Stack</h2>
        <dl className="table">
          {skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd><code>{v}</code></dd></div>)}
        </dl>
      </section>

      <section className="wrap split">
        <div>
          <h2>Experience</h2>
          <p><Link href="/cv">Full CV</Link></p>
        </div>
        <ol className="table">
          {roles.map((r) => (
            <li key={r.org}>
              <code>{period(r)}</code>
              <span>
                <b>{r.title}</b>{r.org !== 'Independent' && <><br />{r.org}</>}
                {r.work && <><br /><Link href={`/work/${r.work}`}>Design notes<span className="vh"> for {findWork(r.work)?.title}</span></Link></>}
              </span>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
