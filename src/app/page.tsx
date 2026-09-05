import Link from 'next/link';
import { Badge, Button, Container, Section, StatTile } from '@cornelprime/ui';
import { api, safe, type PostSummary } from '@/lib/api';
import { PostCard } from '@/components/post-card';

export const revalidate = 300;

const PRINCIPLES = [
  { title: 'Architecture first', body: 'Decide the shape before writing the code. The expensive mistakes are structural, and they are the ones you cannot refactor your way out of.' },
  { title: 'Trade-offs out loud', body: 'Every decision costs something. Naming the cost in the design doc is what separates a choice from a guess.' },
  { title: 'Mentorship is a deliverable', body: 'A team that can operate the system without me is the actual output. Code is a by-product.' },
  { title: 'Ship in slices', body: 'One thin path working end to end beats four layers that each work alone. It is the only honest measure of progress.' },
];

const STACK = [
  ['Languages', 'TypeScript · Java · Python'],
  ['Backend', 'NestJS · Node.js · Spring Boot · Django'],
  ['Frontend', 'React · Next.js · Angular'],
  ['Data', 'PostgreSQL · Redis'],
  ['Cloud', 'AWS · DigitalOcean'],
  ['DevOps', 'Docker · Jenkins · GitHub Actions · Nginx'],
];

export default async function HomePage() {
  const { data: posts } = await safe(
    () => api.posts.list({ limit: 3 }),
    { data: [] as PostSummary[] },
  );

  return (
    <>
      <Section spacing="lg">
        <Container>
          <Badge tone="accent" className="mb-6">
            Open to Director / Head of Engineering roles
          </Badge>

          <h1 className="max-w-4xl font-display text-[length:var(--text-display-xl)] leading-[1.02] tracking-tight">
            Ifoghale Cornelius
          </h1>

          <p className="mt-5 max-w-2xl text-[length:var(--text-body-lg)] leading-relaxed text-[var(--fg-muted)]">
            Engineering Manager and Software Architect.{' '}
            <span className="text-[var(--fg)]">I build the systems the product sits on.</span>{' '}
            Seven years across FinTech, healthcare, media streaming and SaaS — backend
            architecture, distributed systems and the engineering practice around them.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/work">Read the work</Link>
            </Button>
            <Button asChild variant="ghost" size="lg">
              <Link href="/cv">Download CV</Link>
            </Button>
          </div>
        </Container>
      </Section>

      <Section spacing="sm">
        <Container>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatTile label="Experience" value="7+ yrs" detail="Backend to engineering leadership" />
            <StatTile label="Domains" value="4" detail="FinTech · Health · Streaming · SaaS" />
            <StatTile label="Based in" value="Abuja" detail="Nigeria · WAT" />
            <StatTile label="Recognition" value="2024" detail="Problem Solver Award, SeamHealth" />
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <h2 className="font-display text-[length:var(--text-display-lg)] tracking-tight">
            How I work
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="border-l-2 border-[var(--highlight)] pl-5">
                <h3 className="font-display text-[length:var(--text-h3)]">{p.title}</h3>
                <p className="mt-2 text-[var(--fg-muted)] leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {posts.length > 0 && (
        <Section spacing="sm">
          <Container>
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-display text-[length:var(--text-display-lg)] tracking-tight">
                Writing
              </h2>
              <Link href="/writing" className="text-[0.9rem] text-[var(--accent)] hover:underline">
                All posts →
              </Link>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </Container>
        </Section>
      )}

      <Section>
        <Container>
          <h2 className="font-display text-[length:var(--text-display-lg)] tracking-tight">Stack</h2>
          <dl className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {STACK.map(([group, items]) => (
              <div key={group}>
                <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                  {group}
                </dt>
                <dd className="mt-1 text-[0.95rem]">{items}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>
    </>
  );
}
