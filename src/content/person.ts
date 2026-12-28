export const person = {
  name: 'Ifoghale Cornelius',
  role: 'Engineering Manager',
  place: 'Abuja, Nigeria',
  email: 'ifoghalecornelius@gmail.com',
  phone: '+234 809 531 7097',
  whatsapp: 'https://wa.me/2348095317097',
  github: 'https://github.com/CornelMaze',
  linkedin: 'https://www.linkedin.com/in/cornelius-ifoghale',
} as const;

export interface Role {
  title: string;
  org: string;
  place?: string;
  /** Inclusive months, YYYY-MM. No end means current. */
  start: string;
  end?: string;
  /** What the company does, in one line. */
  about?: string;
  points: string[];
  work?: string;
}

export const roles: Role[] = [
  {
    title: 'Engineering Manager',
    org: 'Xchangebox',
    place: 'Abuja, Nigeria',
    start: '2026-04',
    about: 'Financial technology company that builds and runs digital finance products.',
    points: [
      'Lead the teams that design, build, deliver and maintain production systems, across backend, frontend and infrastructure.',
      'Lead engineering on Payrep, a core banking platform covering accounts, transfers, loans and identity checks.',
      'Built the release pipeline that updates Payrep while customers keep using it.',
      'Opened loans, transfers and identity checks to partners.',
      'Designed XchangeBox Capital, a trade finance marketplace, and wrote most of its backend, from first request to final repayment.',
      'Set technical strategy and architecture to match business goals, scale, security and day-to-day operations.',
      'Run engineering planning, priorities and delivery, working with product and business stakeholders.',
      'Set development standards, code review and the way software moves from idea to release.',
      'Hire and mentor engineers, support their careers and manage performance.',
      'Find architectural and technical risks early, and set up the monitoring and alerts that catch the rest.',
    ],
    work: 'payrep-core-banking',
  },
  {
    title: 'Lead Software Engineer and System Designer',
    org: 'Muveta Innovations',
    place: 'Abuja, Nigeria',
    start: '2026-03',
    end: '2026-05',
    about: 'Software company whose products include a short-video streaming platform.',
    points: [
      'Led the architecture and development of a short-video streaming platform.',
      'Designed the backend services and APIs for upload, processing, delivery and playback.',
      'Designed video delivery on AWS CloudFront, with the caching strategy behind it.',
      'Built and integrated transcoding pipelines and HLS streaming, so playback adapts to each device.',
      'Worked with the frontend and product teams to define APIs and technical requirements.',
    ],
    work: 'muveta-video-streaming',
  },
  {
    title: 'Freelance Full-Stack Engineer',
    org: 'Independent',
    start: '2025-07',
    end: '2026-03',
    points: [
      'Designed and built a learning management system integrated with a project management platform.',
      'Designed the APIs and workflows for both sides of the product.',
      'Worked across frontend, backend, database and deployment to deliver it end to end.',
      'Worked directly with stakeholders to turn requirements into a working product.',
    ],
    work: 'learning-management-system',
  },
  {
    title: 'Director of Technology',
    org: 'SeamHealth Innovations',
    place: 'Abuja, Nigeria',
    start: '2021-11',
    end: '2026-02',
    about: 'Healthcare software company for healthcare operations and digital health.',
    points: [
      'Led technology strategy and engineering across software, infrastructure and technical operations.',
      'Led the architecture of the company’s web and mobile applications.',
      'Led engineering teams through design, implementation, code review, deployment and maintenance.',
      'Designed and built the cloud infrastructure and CI/CD pipelines with DigitalOcean, Docker, Jenkins and Nginx.',
      'Set the development standards, code review process and engineering practices.',
      'Turned product and business requirements into architecture and engineering plans.',
      'Led investigations into production problems, and fixed performance, infrastructure and reliability issues.',
      'Mentored engineers across backend, frontend, DevOps and architecture.',
      'Ran stand-ups, sprint planning, technical discussions and work across teams.',
    ],
    work: 'seamhealth-delivery',
  },
  {
    title: 'Full-Stack Engineer, open source contributor',
    org: 'OpenCRVS',
    start: '2022-08',
    end: '2022-12',
    about: 'Open source civil registration platform used by governments.',
    points: [
      'Implemented configuration and features for civil registration in Nigeria.',
      'Merged 31 pull requests into the project, including vital statistics exports and API client credentials issued through the GraphQL gateway.',
      'Worked with an international group of contributors through the project’s code review process.',
    ],
    work: 'opencrvs-nigeria',
  },
  {
    title: 'Full-Stack Engineer',
    org: 'Sun-Dimension Ltd',
    place: 'Abuja, Nigeria',
    start: '2020-02',
    end: '2021-03',
    about: 'Software company building digital products.',
    points: [
      'Led backend development and contributed to the architecture of production applications.',
      'Designed and built backend services and APIs, and agreed API contracts with frontend developers.',
      'Designed sign-in, permissions, validation and other application security.',
      'Diagnosed problems across application, database and infrastructure, and improved performance.',
      'Took part in technical decisions and code reviews.',
    ],
  },
];

export const skills: [string, string][] = [
  ['Engineering leadership', 'Team leadership, hiring, performance management, mentorship, technical strategy, planning and delivery, stakeholder management'],
  ['Architecture', 'System design, distributed systems, microservices, modular monoliths, event-driven architecture, API design, high availability, security, performance'],
  ['Backend and data', 'TypeScript, JavaScript, Java, Python, Node.js, NestJS, Spring Boot, Django, REST APIs, Socket.IO, PostgreSQL, Redis, RabbitMQ, Celery'],
  ['Cloud and DevOps', 'AWS (CloudFront, Route 53, RDS, ElastiCache, S3), DigitalOcean, Docker, Jenkins, Nginx, Linux, CI/CD, monitoring'],
  ['Frontend and mobile', 'Angular, React, Next.js, Vite, Tailwind CSS, Flutter, React Native, Ionic'],
  ['Testing and practice', 'Jest, Jasmine, Karma, unit and integration testing, code review, Agile, Scrum, Git, GitHub, Bitbucket, Postman'],
];

export const certifications: [string, string][] = [
  ['Google Cloud Developer Certification', 'Google Cloud'],
  ['Kubernetes and Cloud Native Essentials (LFS250)', 'The Linux Foundation'],
  ['Building Generative AI Applications using Amazon Bedrock', 'AWS'],
  ['Generative AI Learning Plan for Developers', 'AWS'],
];

const MONTH = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
export const month = (ym: string): string => MONTH.format(new Date(`${ym}-01T00:00:00Z`));
export const period = (r: { start: string; end?: string }): string =>
  `${month(r.start)} to ${r.end ? month(r.end) : 'now'}`;
