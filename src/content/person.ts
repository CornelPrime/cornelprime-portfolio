export const person = {
  name: 'Ifoghale Cornelius',
  role: 'Engineering Manager',
  place: 'Abuja, Nigeria',
  email: 'ifoghalecornelius@gmail.com',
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
  points: string[];
  work?: string;
}

export const roles: Role[] = [
  {
    title: 'Engineering Manager',
    org: 'Xchangebox',
    place: 'Abuja, Nigeria',
    start: '2026-04',
    points: [
      'Lead engineering on Payrep, a core banking platform, and built the release pipeline that updates it while customers use it.',
      'Designed XchangeBox Capital, a trade finance marketplace, and wrote most of its backend.',
      'Lead and grow engineering teams through hiring, mentorship and performance management.',
      'Set system architecture and technical strategy for scalable, secure platforms.',
      'Align delivery with business goals and stakeholder expectations.',
      'Improve code quality, reliability and the development process to shorten time to market.',
      'Keep the work compliant with security and operational practice.',
    ],
    work: 'payrep-core-banking',
  },
  {
    title: 'Lead Software Engineer and System Designer',
    org: 'Muveta Innovations',
    place: 'Abuja, Nigeria',
    start: '2026-03',
    end: '2026-05',
    points: [
      'Led the architecture and development of a short-video streaming platform for a startup.',
      'Designed video delivery on AWS CloudFront, with the caching strategy behind it.',
      'Integrated transcoding pipelines and HLS streaming for playback across devices.',
    ],
    work: 'muveta-video-streaming',
  },
  {
    title: 'Freelance Full-Stack Engineer',
    org: 'Independent',
    start: '2025-07',
    end: '2026-03',
    points: [
      'Built a learning management system integrated with a project management platform.',
      'Delivered maintainable software shaped to client requirements.',
    ],
    work: 'learning-management-system',
  },
  {
    title: 'Director of Technology',
    org: 'SeamHealth Innovations',
    place: 'Abuja, Nigeria',
    start: '2021-11',
    end: '2026-02',
    points: [
      'Architected and developed scalable web applications.',
      'Set up CI/CD pipelines with Jenkins, Bitbucket and DigitalOcean.',
      'Ran code reviews, enforced engineering practice and raised team productivity.',
      'Facilitated stand-ups, sprint planning and collaboration across teams.',
      'Received the Problem Solver Award, 2024.',
    ],
    work: 'seamhealth-delivery',
  },
  {
    title: 'Full-Stack Engineer, open source contributor',
    org: 'OpenCRVS',
    start: '2022-08',
    end: '2022-12',
    points: [
      'Implemented the civil registration system configuration for Nigeria.',
      'Contributed to core application features and architecture.',
    ],
    work: 'opencrvs-nigeria',
  },
  {
    title: 'Full-Stack Engineer',
    org: 'Sun-Dimension Ltd',
    place: 'Abuja, Nigeria',
    start: '2020-02',
    end: '2021-03',
    points: [
      'Built and maintained full-stack applications with strong security practice.',
      'Implemented security protocols to prevent vulnerabilities.',
    ],
  },
];

export const skills: [string, string][] = [
  ['Languages and frameworks', 'JavaScript, TypeScript, Python, Java, Node.js, NestJS, Django, Spring Boot, React, Next.js, Angular, React Native, Ionic, Flutter'],
  ['Data and messaging', 'PostgreSQL, Redis, RabbitMQ, Celery'],
  ['Cloud and DevOps', 'AWS CloudFront, DigitalOcean, Docker, Jenkins, CI/CD, Nginx, caching strategies'],
  ['Architecture', 'System design, microservices, API design, scalable systems'],
  ['Testing', 'Jest, Jasmine, Karma, unit and integration testing'],
  ['Practice', 'Agile, Scrum, continuous delivery, Git, GitHub, Postman'],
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
