export interface Node {
  id: string;
  label: string;
  sub: string;
  /** People are drawn as pills and stored data as cylinders. Everything else is a box. */
  kind?: 'person' | 'store';
  /** The part of the system this project turned on. */
  key?: boolean;
}

/** Where everything sits. The wide canvas is 1020 units across, the tall one 340. */
export interface Layout {
  height: number;
  zones: { label: string; x: number; y: number; w: number; h: number; align?: 'start' | 'middle' | 'end' }[];
  /** Top left corner of each node. */
  at: Record<string, [number, number]>;
  /** For an arrow that leaves downwards and turns, the height at which it turns. Keyed "from>to". */
  bends?: Record<string, number>;
  labels?: [text: string, x: number, y: number, anchor?: 'start' | 'middle' | 'end'][];
}

export interface Diagram {
  alt: string;
  caption?: string;
  nodes: Node[];
  /** Main edges are the path the project was about, drawn in blue. */
  edges: { from: string; to: string; main?: boolean }[];
  wide: Layout;
  tall: Layout;
}

export interface Decision {
  choice: string;
  instead: string;
  why: string;
  cost: string;
}

export interface Work {
  slug: string;
  name: string;
  title: string;
  org: string;
  role: string;
  start: string;
  /** Left out while the work is still going on. */
  end?: string;
  summary: string;
  stack: string[];
  problem: string[];
  did: string[];
  diagram: Diagram;
  walk: { title: string; body: string }[];
  decisions: Decision[];
}

export const work: Work[] = [
  {
    slug: 'payrep-core-banking',
    name: 'Payrep',
    title: 'Payrep, a core banking platform',
    org: 'Xchangebox',
    role: 'Engineering Manager',
    start: '2026-04',
    summary:
      'Payrep runs accounts, transfers, loans and identity checks for customers, staff and partner systems. I lead its engineering, and built the release process that updates it while customers are using it.',
    stack: ['Python', 'Django', 'Celery', 'RabbitMQ', 'Redis', 'PostgreSQL', 'Docker', 'Jenkins'],
    problem: [
      'A bank can’t close for maintenance. People send money at any hour, and other banks retry a transfer whenever they don’t hear back.',
      'So the platform has to change often without stopping, and handle the same instruction twice without moving the money twice.',
    ],
    did: [
      'Lead the engineering work on a platform that was already in use when I joined',
      'Built the release pipeline and production setup that update servers one at a time',
      'Opened loans, transfers and identity checks to partner systems through an API gateway',
      'Worked across sign-in, compliance, transfers and notifications',
      'Set up production monitoring, logs and alerts',
    ],
    diagram: {
      alt: 'Customers, staff and partner systems reach the Django API through a load balancer. The API uses Redis and PostgreSQL. Slow work goes through RabbitMQ to Celery workers, which update PostgreSQL and send messages by SMS, email and push.',
      caption: 'Blue is a live request. Grey is work done in the background.',
      nodes: [
        { id: 'users', label: 'Customers, staff', sub: 'Mobile and web', kind: 'person' },
        { id: 'partners', label: 'Partner systems', sub: 'Signed API calls', kind: 'person' },
        { id: 'lb', label: 'Load balancer', sub: 'Drains for releases', key: true },
        { id: 'api', label: 'API', sub: 'Django', key: true },
        { id: 'queue', label: 'RabbitMQ', sub: 'Jobs wait here' },
        { id: 'workers', label: 'Workers', sub: 'Celery' },
        { id: 'redis', label: 'Redis', sub: 'Sessions and cache', kind: 'store' },
        { id: 'pg', label: 'PostgreSQL', sub: 'Accounts and ledger', kind: 'store' },
        { id: 'messages', label: 'Messages', sub: 'SMS, email, push' },
      ],
      edges: [
        { from: 'api', to: 'queue' },
        { from: 'queue', to: 'workers' },
        { from: 'workers', to: 'pg' },
        { from: 'workers', to: 'messages' },
        { from: 'users', to: 'lb', main: true },
        { from: 'partners', to: 'lb', main: true },
        { from: 'lb', to: 'api', main: true },
        { from: 'api', to: 'redis', main: true },
        { from: 'api', to: 'pg', main: true },
      ],
      wide: {
        height: 382,
        zones: [
          { label: 'Application', x: 270, y: 0, w: 480, h: 382 },
          { label: 'Data', x: 810, y: 0, w: 210, h: 256 },
        ],
        at: { users: [20, 105], partners: [20, 231], lb: [290, 168], api: [560, 42], queue: [560, 168], workers: [560, 294], redis: [830, 42], pg: [830, 168], messages: [830, 294] },
        labels: [['slow jobs', 655, 143, 'start']],
      },
      tall: {
        height: 538,
        zones: [
          { label: 'App', x: 0, y: 100, w: 164, h: 438 },
          { label: 'Data', x: 176, y: 204, w: 164, h: 230 },
        ],
        at: { users: [14, 0], partners: [186, 0], lb: [14, 142], api: [14, 246], queue: [14, 350], workers: [14, 454], redis: [186, 246], pg: [186, 350], messages: [186, 454] },
        bends: { 'partners>lb': 82 },
      },
    },
    walk: [
      { title: 'Arrive', body: 'Apps, the staff portal and partner systems all come in through one load balancer. No server keeps a session of its own, so any of them can answer.' },
      { title: 'Answer', body: 'The API does only what the caller is waiting for, against PostgreSQL and Redis.' },
      { title: 'Finish later', body: 'Slower work joins a queue. If a worker stops, its job waits for another one.' },
      { title: 'Release', body: 'A server is taken out of traffic, updated, checked and put back before the next one is touched.' },
    ],
    decisions: [
      { choice: 'Release one server at a time', instead: 'Replace everything at once', why: 'Customers keep being served throughout.', cost: 'Old and new versions must both work with the same database for a while.' },
      { choice: 'Repeat the original reply when a transfer is retried', instead: 'Process it again', why: 'The money moves once, however often the other bank asks.', cost: 'Every reply has to be kept and matched.' },
      { choice: 'A separate queue for login codes', instead: 'One queue for every message', why: 'A bulk SMS run can’t delay someone signing in.', cost: 'One more set of workers to watch.' },
    ],
  },
  {
    slug: 'xchangebox-capital',
    name: 'XchangeBox Capital',
    title: 'XchangeBox Capital, a trade finance marketplace',
    org: 'Xchangebox',
    role: 'Engineering Manager',
    start: '2026-07',
    summary:
      'Businesses raise short-term finance against a real trade, and investors fund it together. I lead the design and wrote most of the backend, from the first request to the final repayment.',
    stack: ['Python', 'Django', 'Celery', 'RabbitMQ', 'Redis', 'PostgreSQL', 'React', 'Docker'],
    problem: [
      'Small businesses win orders they can’t afford to fill. Banks lend over years, and these businesses need money for weeks.',
      'People with money to lend can’t tell a real trade from an invented one, and somebody has to track every fee, repayment and refund afterwards.',
    ],
    did: [
      'Designed the trade’s life from draft to settled, including counter-offers and refunds',
      'Built the request, partner confirmation, funding and repayment services',
      'Connected it to Payrep for accounts, loans and identity checks',
      'Set up its deployment',
    ],
    diagram: {
      alt: 'Origination: a trader makes a request, a trade partner confirms it, and staff review it. Funding: investors fund approved trades through settlement, which handles payout and repayment. Banking: a custodian bank holds the money and Payrep keeps the loan record.',
      caption: 'Blue follows the trade and its money. Grey is the loan record kept alongside.',
      nodes: [
        { id: 'trader', label: 'Trader', sub: 'Needs finance', kind: 'person' },
        { id: 'partner', label: 'Trade partner', sub: 'Confirms the trade', kind: 'person' },
        { id: 'request', label: 'Request', sub: 'Terms, documents' },
        { id: 'review', label: 'Review', sub: 'Check and negotiate', key: true },
        { id: 'investor', label: 'Investors', sub: 'Fund it together', kind: 'person' },
        { id: 'settle', label: 'Settlement', sub: 'Fund, repay, refund', key: true },
        { id: 'loan', label: 'Payrep', sub: 'Loan and schedule' },
        { id: 'custodian', label: 'Custodian bank', sub: 'Holds the money', kind: 'store' },
      ],
      edges: [
        { from: 'settle', to: 'loan' },
        { from: 'trader', to: 'request', main: true },
        { from: 'partner', to: 'request', main: true },
        { from: 'request', to: 'review', main: true },
        { from: 'review', to: 'settle', main: true },
        { from: 'investor', to: 'settle', main: true },
        { from: 'settle', to: 'custodian', main: true },
      ],
      wide: {
        height: 320,
        zones: [
          { label: 'Origination', x: 270, y: 0, w: 480, h: 130 },
          { label: 'Funding', x: 540, y: 190, w: 210, h: 130 },
          { label: 'Banking', x: 810, y: 0, w: 210, h: 320 },
        ],
        at: { trader: [20, 0], partner: [20, 84], request: [290, 42], review: [560, 42], investor: [290, 232], settle: [560, 232], loan: [830, 42], custodian: [830, 232] },
        labels: [['approved', 655, 165, 'start'], ['invest', 500, 257]],
      },
      tall: {
        height: 558,
        zones: [
          { label: 'Origination', x: 0, y: 100, w: 340, h: 126, align: 'end' },
          { label: 'Funding', x: 172, y: 266, w: 168, h: 126 },
          { label: 'Banking', x: 0, y: 432, w: 340, h: 126 },
        ],
        at: { trader: [14, 0], partner: [186, 0], request: [14, 142], review: [186, 142], investor: [14, 308], settle: [186, 308], loan: [14, 474], custodian: [186, 474] },
        bends: { 'partner>request': 82, 'settle>loan': 412 },
        labels: [['approved', 266, 251, 'start']],
      },
    },
    walk: [
      { title: 'Request', body: 'A trader sets out the amount, the return and the length, with documents. The other company in the trade confirms it is real.' },
      { title: 'Review', body: 'Staff check the trade and can counter the terms. The original figures are kept beside the agreed ones.' },
      { title: 'Fund', body: 'Investors each take a part. If the trade doesn’t fill in time, they are refunded.' },
      { title: 'Repay', body: 'Repayments follow the schedule in Payrep, then investors receive their money and their share of the return.' },
    ],
    decisions: [
      { choice: 'Keep the loan in the core banking system', instead: 'Run a second loan book', why: 'There is one schedule and one balance to trust.', cost: 'XchangeBox Capital depends on another system being reachable.' },
      { choice: 'Record a transfer before sending it', instead: 'Record it when the bank replies', why: 'A lost reply never means lost track of money.', cost: 'Unconfirmed transfers stay on hold until they are checked.' },
      { choice: 'Describe each type of finance as data', instead: 'Build separate screens for each', why: 'A new type doesn’t need a new version of the app.', cost: 'Every type has to fit the same building blocks.' },
    ],
  },
  {
    slug: 'muveta-video-streaming',
    name: 'Muveta',
    title: 'Short-video streaming platform',
    org: 'Muveta Innovations',
    role: 'Lead Software Engineer and System Designer',
    start: '2026-03',
    end: '2026-05',
    summary:
      'I led the architecture and development of a startup’s streaming platform, from the moment a video is uploaded to the moment it plays on someone else’s phone.',
    stack: ['Node.js', 'NestJS', 'AWS CloudFront', 'HLS', 'Redis', 'PostgreSQL'],
    problem: [
      'Short video is unforgiving. People swipe quickly, expect the next clip to start at once, and watch on everything from new phones on fibre to old ones on a weak mobile signal.',
      'A single uploaded file can’t serve all of them. The platform had to turn each upload into something that adapts to the viewer, and deliver it from close by.',
    ],
    did: [
      'Led the architecture and development of the platform',
      'Designed the services and APIs for upload, processing, delivery and playback',
      'Designed video delivery on AWS CloudFront and the caching strategy behind it',
      'Integrated the transcoding pipeline and HLS streaming for playback across devices',
    ],
    diagram: {
      alt: 'Publishing: a creator uploads to the upload API, which feeds transcoding, which produces HLS segments. Delivery: CloudFront caches the segments and serves them to the viewer. Playback: the viewer’s app asks the playback API what to play, and the API reads Redis and PostgreSQL.',
      caption: 'Blue follows the video. Grey follows requests for what to play.',
      nodes: [
        { id: 'creator', label: 'Creator', sub: 'Records and uploads', kind: 'person' },
        { id: 'upload', label: 'Upload API', sub: 'NestJS' },
        { id: 'transcode', label: 'Transcoding', sub: 'One file, many sizes', key: true },
        { id: 'hls', label: 'HLS segments', sub: 'Short pieces', kind: 'store' },
        { id: 'edge', label: 'CloudFront', sub: 'Cached near viewers', key: true },
        { id: 'viewer', label: 'Viewer', sub: 'Adapts as it plays', kind: 'person' },
        { id: 'play', label: 'Playback API', sub: 'What to play next' },
        { id: 'redis', label: 'Redis', sub: 'Hot data', kind: 'store' },
        { id: 'pg', label: 'PostgreSQL', sub: 'Source of truth', kind: 'store' },
      ],
      edges: [
        { from: 'creator', to: 'upload', main: true },
        { from: 'upload', to: 'transcode', main: true },
        { from: 'transcode', to: 'hls', main: true },
        { from: 'hls', to: 'edge', main: true },
        { from: 'edge', to: 'viewer', main: true },
        { from: 'viewer', to: 'play' },
        { from: 'play', to: 'redis' },
        { from: 'play', to: 'pg' },
      ],
      wide: {
        height: 396,
        zones: [
          { label: 'Publishing', x: 270, y: 0, w: 750, h: 130 },
          { label: 'Playback', x: 0, y: 180, w: 480, h: 216 },
          { label: 'Delivery', x: 810, y: 180, w: 210, h: 216 },
        ],
        at: { creator: [20, 42], upload: [290, 42], transcode: [560, 42], hls: [830, 42], edge: [830, 265], viewer: [560, 265], play: [290, 265], redis: [20, 222], pg: [20, 308] },
        labels: [['original', 230, 67], ['renditions', 780, 67], ['segments', 770, 290], ['next clip', 520, 290]],
      },
      tall: {
        height: 746,
        zones: [
          { label: 'Publishing', x: 0, y: 100, w: 340, h: 230, align: 'end' },
          { label: 'Delivery', x: 172, y: 370, w: 168, h: 126 },
          { label: 'Playback', x: 0, y: 536, w: 340, h: 210, align: 'end' },
        ],
        at: { creator: [14, 0], upload: [14, 142], transcode: [186, 142], hls: [186, 246], edge: [186, 412], viewer: [14, 412], play: [14, 578], redis: [186, 578], pg: [186, 662] },
        labels: [['original', 94, 87, 'start'], ['next clip', 94, 520, 'start']],
      },
    },
    walk: [
      { title: 'Upload', body: 'The upload API takes the original file and hands it on for processing, so the creator isn’t left waiting for the slow part.' },
      { title: 'Transcode', body: 'The pipeline encodes each video at several sizes and cuts every version into short HLS segments.' },
      { title: 'Deliver', body: 'CloudFront keeps segments close to viewers. Popular clips rarely need to travel from the origin again.' },
      { title: 'Play', body: 'The player picks a size for each segment, stepping down when the network weakens and back up when it recovers.' },
    ],
    decisions: [
      { choice: 'HLS with several renditions', instead: 'One MP4 for everyone', why: 'Playback can follow the network instead of failing with it.', cost: 'More encoding work and more storage for every upload.' },
      { choice: 'Serve video from the CDN', instead: 'Serve it from the application', why: 'Video traffic never competes with API traffic.', cost: 'Cache rules become part of the design and have to be right.' },
      { choice: 'Process after upload', instead: 'Process during the request', why: 'A slow encode can’t block or break an upload.', cost: 'The product has to show that a video is still being prepared.' },
    ],
  },
  {
    slug: 'seamhealth-delivery',
    name: 'SeamHealth',
    title: 'Delivery platform for healthcare applications',
    org: 'SeamHealth Innovations',
    role: 'Director of Technology',
    start: '2021-11',
    end: '2026-02',
    summary:
      'I led technology at SeamHealth: the architecture of its web and mobile applications, the pipelines that shipped them, and the engineering practice of the team behind both.',
    stack: ['Angular', 'Node.js', 'PostgreSQL', 'Docker', 'Jenkins', 'Bitbucket', 'DigitalOcean', 'Nginx'],
    problem: [
      'Healthcare software is used while someone is being looked after, so an outage or a bad release lands on people who have more important things to deal with.',
      'With several applications in production, reliability couldn’t rest on individual effort. It needed a shared way of designing, reviewing and releasing software.',
    ],
    did: [
      'Architected and developed the company’s web applications',
      'Built the CI/CD pipelines with Jenkins, Bitbucket and DigitalOcean',
      'Ran code reviews and set the engineering standards',
      'Facilitated stand-ups, sprint planning and work across teams',
      'Led investigations into production problems across the applications',
    ],
    diagram: {
      alt: 'Pipeline: an engineer opens a pull request in Bitbucket, Jenkins builds and tests it, and the result is a Docker image. Production: the image runs as the applications on DigitalOcean. Users reach them through Nginx, and they store data in PostgreSQL.',
      caption: 'Blue follows a change to production. Grey follows a user’s request.',
      nodes: [
        { id: 'dev', label: 'Engineer', sub: 'Opens a change', kind: 'person' },
        { id: 'bb', label: 'Bitbucket', sub: 'Code review' },
        { id: 'ci', label: 'Jenkins', sub: 'Build and test', key: true },
        { id: 'img', label: 'Docker image', sub: 'Same everywhere' },
        { id: 'users', label: 'Users', sub: 'Web and mobile', kind: 'person' },
        { id: 'nginx', label: 'Nginx', sub: 'Routes traffic' },
        { id: 'app', label: 'Applications', sub: 'On DigitalOcean', key: true },
        { id: 'pg', label: 'PostgreSQL', sub: 'Application data', kind: 'store' },
      ],
      edges: [
        { from: 'dev', to: 'bb', main: true },
        { from: 'bb', to: 'ci', main: true },
        { from: 'ci', to: 'img', main: true },
        { from: 'img', to: 'app', main: true },
        { from: 'users', to: 'nginx' },
        { from: 'nginx', to: 'app' },
        { from: 'app', to: 'pg' },
      ],
      wide: {
        height: 320,
        zones: [
          { label: 'Pipeline', x: 270, y: 0, w: 750, h: 130 },
          { label: 'Production', x: 270, y: 190, w: 750, h: 130 },
        ],
        at: { dev: [20, 42], bb: [290, 42], ci: [560, 42], img: [830, 42], users: [20, 232], nginx: [290, 232], app: [560, 232], pg: [830, 232] },
        bends: { 'img>app': 160 },
        labels: [['pull request', 230, 67], ['builds', 780, 67], ['release', 780, 151], ['requests', 230, 257]],
      },
      tall: {
        height: 704,
        zones: [
          { label: 'Pipeline', x: 0, y: 100, w: 340, h: 230, align: 'end' },
          { label: 'Production', x: 0, y: 370, w: 340, h: 230 },
        ],
        at: { dev: [14, 0], bb: [14, 142], ci: [186, 142], img: [186, 246], nginx: [14, 412], app: [186, 412], pg: [186, 516], users: [14, 640] },
        labels: [['pull request', 94, 87, 'start'], ['release', 266, 355, 'start'], ['requests', 94, 624, 'start']],
      },
    },
    walk: [
      { title: 'Review', body: 'Every change goes through a pull request. Review is where standards are kept and where people learn the system.' },
      { title: 'Build and test', body: 'Jenkins runs the same steps for every change, so quality doesn’t depend on who is releasing.' },
      { title: 'Package', body: 'A Docker image carries the application and its environment together from the pipeline to the server.' },
      { title: 'Release', body: 'The image runs on DigitalOcean behind Nginx. Releasing is a routine step instead of an event.' },
    ],
    decisions: [
      { choice: 'One pipeline for every application', instead: 'Separate release steps for each', why: 'Anyone on the team can release any of them.', cost: 'The pipeline itself needs an owner and upkeep.' },
      { choice: 'Containers on DigitalOcean', instead: 'A managed Kubernetes platform', why: 'The team could understand and fix all of it.', cost: 'Scaling is more manual.' },
      { choice: 'Review before merge, always', instead: 'Review when there is time', why: 'It spreads knowledge as well as catching mistakes.', cost: 'Changes take longer to land.' },
    ],
  },
  {
    slug: 'opencrvs-nigeria',
    name: 'OpenCRVS',
    title: 'Civil registration, configured for Nigeria',
    org: 'OpenCRVS',
    role: 'Full-Stack Engineer, open source contributor',
    start: '2022-08',
    end: '2022-12',
    summary:
      'OpenCRVS is open source software that governments use to register births and deaths. I implemented its configuration for Nigeria and contributed to the core application.',
    stack: ['TypeScript', 'React', 'Node.js', 'Open source'],
    problem: [
      'A birth record is often the first proof that a person exists in the eyes of the state. The need is the same in every country, but the forms, places and certificates are all different.',
      'The work was to express how registration works in Nigeria without splitting off from the software every other country shares.',
    ],
    did: [
      'Implemented the civil registration system configuration for Nigeria',
      'Contributed to core application features and architecture',
      'Worked with an international team on a distributed codebase',
    ],
    diagram: {
      alt: 'Country configuration: places, forms and certificates make up the Nigeria configuration. The shared OpenCRVS core reads it and serves field staff and registrars.',
      caption: 'Blue is what makes the system Nigerian. Grey is the same in every country.',
      nodes: [
        { id: 'places', label: 'Places', sub: 'States, local areas' },
        { id: 'forms', label: 'Forms', sub: 'What to ask' },
        { id: 'cert', label: 'Certificates', sub: 'What to print' },
        { id: 'config', label: 'Nigeria config', sub: 'Everything local', key: true },
        { id: 'core', label: 'OpenCRVS core', sub: 'Open source' },
        { id: 'field', label: 'Field staff', sub: 'Declare a birth', kind: 'person' },
        { id: 'reg', label: 'Registrar', sub: 'Validates, registers', kind: 'person' },
      ],
      edges: [
        { from: 'places', to: 'config', main: true },
        { from: 'forms', to: 'config', main: true },
        { from: 'cert', to: 'config', main: true },
        { from: 'config', to: 'core', main: true },
        { from: 'core', to: 'field' },
        { from: 'core', to: 'reg' },
      ],
      wide: {
        height: 302,
        zones: [
          { label: 'Country configuration', x: 0, y: 0, w: 480, h: 302 },
          { label: 'Shared core', x: 540, y: 0, w: 210, h: 302 },
        ],
        at: { places: [20, 42], forms: [20, 128], cert: [20, 214], config: [290, 128], core: [560, 128], field: [850, 85], reg: [850, 171] },
      },
      tall: {
        height: 594,
        zones: [
          { label: 'Country configuration', x: 0, y: 0, w: 340, h: 294 },
          { label: 'Shared core', x: 0, y: 334, w: 340, h: 126 },
        ],
        at: { places: [14, 42], forms: [14, 126], cert: [14, 210], config: [186, 126], core: [100, 376], field: [14, 530], reg: [186, 530] },
        bends: { 'config>core': 314, 'core>field': 495, 'core>reg': 495 },
      },
    },
    walk: [
      { title: 'Describe the country', body: 'Administrative areas, form questions and certificates are defined as configuration.' },
      { title: 'Keep the core shared', body: 'The core application reads that configuration. It doesn’t need to know which country it is serving.' },
      { title: 'Register', body: 'Staff declare, validate and register each event through forms that match local practice.' },
      { title: 'Contribute back', body: 'When something belonged to everyone, it went into the core, where every country benefits.' },
    ],
    decisions: [
      { choice: 'Configure the country', instead: 'Fork the application', why: 'Fixes to the core keep reaching Nigeria.', cost: 'Some local needs wait until the core supports them.' },
      { choice: 'Contribute shared needs upstream', instead: 'Patch them locally', why: 'One implementation, maintained in one place.', cost: 'It has to suit every country, which takes discussion.' },
    ],
  },
  {
    slug: 'learning-management-system',
    name: 'Learning platform',
    title: 'Learning and project management platform',
    org: 'Independent',
    role: 'Freelance Full-Stack Engineer',
    start: '2025-07',
    end: '2026-03',
    summary:
      'I designed and delivered a learning management system integrated with a project management platform, so that training and day-to-day work sit side by side.',
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
    problem: [
      'Training usually lives in one tool and the work it prepares people for in another. Nobody can easily see whether learning is turning into work.',
      'The client needed both in one product, with a single set of people and permissions underneath.',
    ],
    did: [
      'Developed the learning management system and its project management integration',
      'Designed the APIs and workflows for both sides of the product',
      'Worked across frontend, backend, database and deployment',
    ],
    diagram: {
      alt: 'Learners use the learning area and project leads use the projects area. Both areas call one API, which keeps people, courses and tasks in one PostgreSQL database.',
      nodes: [
        { id: 'learner', label: 'Learner', sub: 'Takes courses', kind: 'person' },
        { id: 'lead', label: 'Project lead', sub: 'Plans the work', kind: 'person' },
        { id: 'lms', label: 'Learning', sub: 'Courses, progress' },
        { id: 'pm', label: 'Projects', sub: 'Tasks and boards' },
        { id: 'api', label: 'One API', sub: 'Node.js, TypeScript', key: true },
        { id: 'pg', label: 'PostgreSQL', sub: 'People, courses, tasks', kind: 'store' },
      ],
      edges: [
        { from: 'learner', to: 'lms' },
        { from: 'lead', to: 'pm' },
        { from: 'lms', to: 'api', main: true },
        { from: 'pm', to: 'api', main: true },
        { from: 'api', to: 'pg', main: true },
      ],
      wide: {
        height: 216,
        zones: [
          { label: 'React interfaces', x: 270, y: 0, w: 210, h: 216 },
          { label: 'Shared backend', x: 540, y: 0, w: 480, h: 216 },
        ],
        at: { learner: [20, 42], lead: [20, 128], lms: [290, 42], pm: [290, 128], api: [560, 85], pg: [830, 85] },
      },
      tall: {
        height: 496,
        zones: [
          { label: 'Interfaces', x: 0, y: 100, w: 340, h: 126, align: 'middle' },
          { label: 'Shared backend', x: 0, y: 266, w: 340, h: 230 },
        ],
        at: { learner: [14, 0], lead: [186, 0], lms: [14, 142], pm: [186, 142], api: [100, 308], pg: [100, 412] },
        bends: { 'lms>api': 246, 'pm>api': 246 },
      },
    },
    walk: [
      { title: 'Two areas, one product', body: 'Learners and project leads each get an interface shaped to their job.' },
      { title: 'One API', body: 'Both areas use the same services, so a person, a role or a permission means the same thing everywhere.' },
      { title: 'One database', body: 'Courses and tasks can refer to each other directly, with no sync job in between.' },
    ],
    decisions: [
      { choice: 'One shared data model', instead: 'Two systems kept in sync', why: 'There is no second copy to drift out of date.', cost: 'Changes on one side have to consider the other.' },
      { choice: 'TypeScript from database to browser', instead: 'A different language on each side', why: 'One person can follow a feature all the way through.', cost: 'Less room to pick a specialist tool for each layer.' },
    ],
  },
];

/** OpenCRVS has its own section on the front page. */
export const systems = work.filter((w) => w.slug !== 'opencrvs-nigeria');
export const findWork = (slug: string): Work | undefined => work.find((w) => w.slug === slug);
