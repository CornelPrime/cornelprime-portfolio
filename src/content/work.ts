import type { Icon } from '@/components/iso';

/**
 * Everything here is public. Describe what a product does and what was hard
 * about it. Diagrams are simplified: people and capabilities, never the real
 * components, hosts, vendors or security controls.
 */
export interface Work {
  slug: string;
  name: string;
  title: string;
  org: string;
  role: string;
  start: string;
  /** Left out while the work is still going on. */
  end?: string;
  /** What it is, in a few words. */
  kind: string;
  /** The project's colour, wherever it appears. */
  colour: string;
  icon: Icon;
  summary: string;
  stack: string[];
  problem: string[];
  /** The simplified diagram: [icon, name, note] on each side, and what the product does between them. */
  overview: { from: [Icon, string, string][]; parts: string[]; to: [Icon, string, string][] };
  does: { title: string; body: string }[];
  /** What guided the work, and what it cost. */
  principles: { title: string; why: string; cost: string }[];
  did: string[];
}

export const work: Work[] = [
  {
    slug: 'payrep-core-banking',
    name: 'Payrep',
    title: 'Payrep, a core banking platform',
    org: 'Xchangebox',
    role: 'Engineering Manager',
    start: '2026-04',
    kind: 'Core banking platform',
    colour: '#1f9d78',
    icon: 'bank',
    summary:
      'Payrep runs accounts, transfers, loans and identity checks for customers, staff and partners. I lead its engineering, and built the release process that updates it while customers are using it.',
    stack: ['Python', 'Django', 'PostgreSQL', 'Docker'],
    problem: [
      'A bank can’t close for maintenance. People send money at any hour, and expect it to arrive once.',
      'So the platform has to change often without stopping, and stay correct when the networks around it don’t.',
    ],
    overview: {
      from: [['person', 'Customers', 'Mobile and web'], ['team', 'Staff', 'Look after accounts'], ['link', 'Partners', 'Build on top of it']],
      parts: ['Accounts', 'Transfers', 'Loans', 'Identity checks'],
      to: [['bank', 'Other banks', 'Send and receive'], ['record', 'Account records', 'One balance to trust'], ['message', 'Messages', 'Keep people informed']],
    },
    does: [
      { title: 'For customers', body: 'Accounts, transfers and loans, at any hour of the day.' },
      { title: 'For staff', body: 'One place to look after customers, lending and compliance.' },
      { title: 'For partners', body: 'Loans, transfers and identity checks they can offer inside their own products.' },
    ],
    principles: [
      { title: 'Change it without stopping it', why: 'Customers keep being served while a release goes out.', cost: 'Every change has to work alongside the version before it.' },
      { title: 'Money moves once', why: 'A repeated instruction must never become a repeated payment.', cost: 'More care, and more testing, on every path that touches a balance.' },
      { title: 'Urgent things go first', why: 'Someone signing in shouldn’t wait behind routine work.', cost: 'Priorities have to be decided and kept up to date.' },
    ],
    did: [
      'Lead the engineers, the technical direction and the planning behind it',
      'Took over a platform that was already in use when I joined',
      'Built the release process that updates it without interrupting customers',
      'Opened loans, transfers and identity checks to partners',
      'Worked across sign-in, compliance, transfers and notifications',
      'Set up production monitoring and alerts',
    ],
  },
  {
    slug: 'xchangebox-capital',
    name: 'XchangeBox Capital',
    title: 'XchangeBox Capital, a trade finance marketplace',
    org: 'Xchangebox',
    role: 'Engineering Manager',
    start: '2026-07',
    kind: 'Trade finance marketplace',
    colour: '#4a78ff',
    icon: 'coins',
    summary:
      'Businesses raise short-term finance against a real trade, and investors fund it together. I lead the design and wrote most of the backend, from the first request to the final repayment.',
    stack: ['Python', 'Django', 'PostgreSQL', 'React', 'Docker'],
    problem: [
      'Small businesses win orders they can’t afford to fill. Banks lend over years, and these businesses need money for weeks.',
      'People with money to lend can’t tell a real trade from an invented one, and somebody has to track every fee, repayment and refund afterwards.',
    ],
    overview: {
      from: [['shop', 'Businesses', 'Ask for finance'], ['link', 'Trade partners', 'Confirm the trade'], ['coins', 'Investors', 'Fund it together']],
      parts: ['Request', 'Review', 'Funding', 'Repayment'],
      to: [['bank', 'Bank', 'Holds the money'], ['record', 'Loan record', 'One schedule for each']],
    },
    does: [
      { title: 'Request', body: 'A business sets out the amount, the return and the length. The other company in the trade confirms it is real.' },
      { title: 'Review', body: 'Each trade is checked before anyone can fund it, and the terms can be negotiated.' },
      { title: 'Fund', body: 'Investors each take a part. If the trade doesn’t fill in time, they are refunded.' },
      { title: 'Repay', body: 'Investors receive their money and their share of the return.' },
    ],
    principles: [
      { title: 'One record of every loan', why: 'There is one schedule and one balance to trust.', cost: 'It takes more agreement up front than keeping separate books.' },
      { title: 'Never lose track of money', why: 'Every naira should be accounted for, even when something fails halfway.', cost: 'Anything uncertain waits until it has been checked.' },
      { title: 'Leave room for new kinds of finance', why: 'A new type shouldn’t mean building the product again.', cost: 'Every type has to fit the same building blocks.' },
    ],
    did: [
      'Designed the trade’s life from draft to settled, including counter-offers and refunds',
      'Built most of the backend for requests, confirmation, funding and repayment',
      'Set up its deployment',
    ],
  },
  {
    slug: 'muveta-video-streaming',
    name: 'Muveta',
    title: 'Muveta, a short-video streaming platform',
    org: 'Muveta Innovations',
    role: 'Lead Software Engineer and System Designer',
    start: '2026-03',
    end: '2026-05',
    kind: 'Short-video streaming',
    colour: '#b265e8',
    icon: 'play',
    summary:
      'I led the architecture and development of a short-video platform, from the moment a video is uploaded to the moment it plays on someone else’s phone.',
    stack: ['Node.js', 'NestJS', 'AWS CloudFront', 'HLS'],
    problem: [
      'Short video is unforgiving. People swipe quickly, expect the next clip to start at once, and watch on everything from new phones on fibre to old ones on a weak mobile signal.',
      'A single uploaded file can’t serve all of them. The platform had to adapt each video to the person watching.',
    ],
    overview: {
      from: [['camera', 'Creators', 'Upload a clip']],
      parts: ['Upload', 'Prepare for every screen', 'Deliver from nearby'],
      to: [['play', 'Viewers', 'Quality fits the network']],
    },
    does: [
      { title: 'Upload', body: 'Creators post a clip and carry on, without waiting for the slow part.' },
      { title: 'Prepare', body: 'Each clip is made ready for many kinds of screen and connection.' },
      { title: 'Play', body: 'Quality steps down when the network weakens and back up when it recovers.' },
    ],
    principles: [
      { title: 'Follow the network', why: 'A softer picture is better than a stalled one.', cost: 'More processing and storage for every upload.' },
      { title: 'Keep video close to viewers', why: 'Clips start sooner when they travel less.', cost: 'Caching becomes part of the design and has to be right.' },
      { title: 'Never make creators wait', why: 'Slow processing can’t block or break an upload.', cost: 'The product has to show that a video is still being prepared.' },
    ],
    did: [
      'Led the architecture and development of the platform',
      'Designed the backend services and APIs for upload, processing, delivery and playback',
      'Designed video delivery and the caching strategy behind it',
      'Built and integrated transcoding and adaptive streaming for playback across devices',
      'Worked with the frontend and product teams to define APIs and requirements',
    ],
  },
  {
    slug: 'seamhealth-delivery',
    name: 'SeamHealth',
    title: 'SeamHealth, software for healthcare',
    org: 'SeamHealth Innovations',
    role: 'Director of Technology',
    start: '2021-11',
    end: '2026-02',
    kind: 'Software for healthcare',
    colour: '#ef5f78',
    icon: 'heart',
    summary:
      'I led technology at SeamHealth: the architecture of its web and mobile applications, the way they were shipped, and the engineering practice of the team behind them.',
    stack: ['Angular', 'Node.js', 'PostgreSQL', 'Docker', 'Jenkins', 'DigitalOcean'],
    problem: [
      'Healthcare software is used while someone is being looked after, so an outage or a bad release lands on people who have more important things to deal with.',
      'With several applications in production, reliability couldn’t rest on individual effort. It needed a shared way of designing, reviewing and releasing software.',
    ],
    overview: {
      from: [['code', 'Engineers', 'Propose a change']],
      parts: ['Review', 'Build and test', 'Release'],
      to: [['browser', 'Web apps', 'In the browser'], ['phone', 'Mobile apps', 'On the phone']],
    },
    does: [
      { title: 'Review', body: 'Every change is read by someone else. It is where standards are kept and where people learn the system.' },
      { title: 'Test', body: 'The same checks run for every change, so quality doesn’t depend on who is releasing.' },
      { title: 'Release', body: 'Shipping is a routine step instead of an event.' },
    ],
    principles: [
      { title: 'One way to release everything', why: 'Anyone on the team can ship any of the applications.', cost: 'The process itself needs an owner and upkeep.' },
      { title: 'Only tools the team can fix', why: 'When something breaks, the people on hand understand all of it.', cost: 'Some things stay more manual than they could be.' },
      { title: 'Review before merge, always', why: 'It spreads knowledge as well as catching mistakes.', cost: 'Changes take longer to land.' },
    ],
    did: [
      'Led technology strategy and engineering across software, infrastructure and operations',
      'Led the architecture of the web and mobile applications',
      'Designed the cloud infrastructure and built the pipelines that shipped to it',
      'Set the development standards, code review process and engineering practices',
      'Mentored engineers across backend, frontend, DevOps and architecture',
      'Led investigations into production problems across the applications',
    ],
  },
  {
    slug: 'opencrvs-nigeria',
    name: 'OpenCRVS',
    title: 'OpenCRVS, civil registration for Nigeria',
    org: 'OpenCRVS',
    role: 'Full-Stack Engineer, open source contributor',
    start: '2022-08',
    end: '2022-12',
    kind: 'Civil registration for Nigeria',
    colour: '#22a7b8',
    icon: 'form',
    summary:
      'OpenCRVS is open source software that governments use to register births and deaths. I implemented its configuration for Nigeria and contributed to the core application.',
    stack: ['TypeScript', 'React', 'Node.js'],
    problem: [
      'A birth record is often the first proof that a person exists in the eyes of the state. The need is the same in every country, but the forms, places and certificates are all different.',
      'The work was to express how registration works in Nigeria without splitting off from the software every other country shares.',
    ],
    overview: {
      from: [['place', 'Places', 'States, local areas'], ['form', 'Forms', 'What to ask'], ['seal', 'Certificates', 'What to print']],
      parts: ['Declare', 'Register', 'Certify'],
      to: [['team', 'Field staff', 'Record a birth or death'], ['seal', 'Registrars', 'Make it official']],
    },
    does: [
      { title: 'Declare', body: 'Staff record a birth or a death through forms that match local practice.' },
      { title: 'Register', body: 'A registrar validates the record and makes it official.' },
      { title: 'Certify', body: 'The family receives a certificate in the form their country uses.' },
    ],
    principles: [
      { title: 'Configure the country, don’t fork the software', why: 'Improvements to the shared project keep reaching Nigeria.', cost: 'Some local needs wait until the project supports them.' },
      { title: 'Give shared fixes back', why: 'One implementation, maintained in one place.', cost: 'It has to suit every country, which takes discussion.' },
    ],
    did: [
      'Implemented the civil registration system configuration for Nigeria',
      'Contributed to core application features and architecture',
      'Worked with an international team on a distributed codebase',
    ],
  },
  {
    slug: 'learning-management-system',
    name: 'Learning platform',
    title: 'A learning and project management platform',
    org: 'Independent',
    role: 'Freelance Full-Stack Engineer',
    start: '2025-07',
    end: '2026-03',
    kind: 'Learning and projects in one',
    colour: '#d9a441',
    icon: 'book',
    summary:
      'I designed and delivered a learning management system integrated with a project management platform, so that training and day-to-day work sit side by side.',
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
    problem: [
      'Training usually lives in one tool and the work it prepares people for in another. Nobody can easily see whether learning is turning into work.',
      'The client needed both in one product, with a single set of people and permissions underneath.',
    ],
    overview: {
      from: [['book', 'Learners', 'Take courses'], ['board', 'Project leads', 'Plan the work']],
      parts: ['Courses and progress', 'Tasks and boards', 'People and permissions'],
      to: [['record', 'One shared record', 'Learning next to work']],
    },
    does: [
      { title: 'Learn', body: 'Learners take courses and see their progress.' },
      { title: 'Work', body: 'Project leads plan tasks and follow them on boards.' },
      { title: 'Connect', body: 'A person, a role or a permission means the same thing on both sides.' },
    ],
    principles: [
      { title: 'One product, not two in sync', why: 'There is no second copy to drift out of date.', cost: 'Changes on one side have to consider the other.' },
      { title: 'One language throughout', why: 'One person can follow a feature all the way through.', cost: 'Less room to pick a specialist tool for each part.' },
    ],
    did: [
      'Designed and built the learning management system and its project management integration',
      'Designed the APIs and workflows for both sides of the product',
      'Worked across frontend, backend, database and deployment',
      'Worked directly with stakeholders to turn requirements into a working product',
    ],
  },
];

export const findWork = (slug: string): Work | undefined => work.find((w) => w.slug === slug);
