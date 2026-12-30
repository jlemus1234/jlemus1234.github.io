export interface Contact {
  location: string;
  email: string;
  github: string;
  website: string;
}

export interface Highlight {
  text: string;
  details?: string;
  group?: string;
  solo?: boolean;
  /** Show the details openly instead of behind a toggle */
  featured?: boolean;
}

export interface Job {
  /** Anchor slug on /work, e.g. /work#wix */
  id: string;
  /** Set to false to show a role on /work but not on the resume */
  resume?: false;
  summary?: string;
  note?: string;
  /** Number the highlights when they happened in sequence */
  numbered?: boolean;
  highlights?: Highlight[];
  employer: string;
  location: string;
  title: string;
  startDate: string;
  endDate: string;
  bullets: string[];
}

export interface EducationEntry {
  school: string;
  location: string;
  degree: string;
  year: string;
}

export const contact: Contact = {
  location: 'White Plains, NY',
  email: 'Jose.A.LemusOrtiz@gmail.com',
  github: 'https://github.com/jlemus1234',
  website: 'https://joselemus.me',
};

export const summary =
  'Software Engineer · Full-Stack · Building production platforms, from marketplaces to AI-driven features.';

export const skills = {
  'Programming Languages': ['TypeScript', 'JavaScript', 'HTML', 'CSS', 'SQL'],
  Technologies: [
    'Next.js',
    'React',
    'Redux',
    'REST APIs',
    'Node.js',
    'TanStack Query',
    'Claude API',
    'Jest',
    'Playwright',
    'AWS',
  ],
};

export const experience: Job[] = [
  {
    employer: 'Power Innovation Partners',
    id: 'power-innovation-partners',
    summary: 'Consulting on software development and AI adoption.',
    highlights: [
      { text: 'Presentations and live demos on connecting AI platforms to third-party services and using Claude Code in a development workflow' },
      { text: 'On-site technical advisor for the company’s hackathon' },
    ],
    location: 'New York, NY',
    title: 'Independent Consultant',
    startDate: 'August 2026',
    endDate: 'September 2026',
    bullets: [
      'Engaged as a consultant on software development and AI adoption, delivering presentations with live demos on integrating AI platforms including Claude with third-party services and using Claude Code in a development workflow.',
      'Served as on-site technical advisor during the company’s hackathon, guiding teams through technical decisions and implementation.',
    ],
  },
  {
    employer: 'Wix.com',
    id: 'wix',
    summary:
      'Built the Wix Marketplace and the services and tools around it for the partners who sell there.',
    highlights: [
      {
        group: 'AI',
        text: 'Agent skills for chatbot recommendations',
        details:
          'AI agent skills that let Wix chatbots recommend partner services and Wix offerings based on the conversation.',
      },
      {
        group: 'Clients and public',
        text: 'Marketplace storefront',
        details:
          'Launched and developed the Wix Marketplace using Next.js, where partners offer their services and custom-made templates for sale to the public.',
      },
      { group: 'Clients and public', text: 'Auto-match brief submission and matching' },
      {
        group: 'Partner tools',
        featured: true,
        text: 'Backend-for-frontend services for partner business tools',
        details:
          'Designed and implemented services that aggregate data across internal microservices, then built the frontends on top of them for offers, invoicing, earnings tracking, client management, and project handoff.',
      },
      {
        group: 'Partner tools',
        text: 'Custom Branding app',
        details:
          'Let users upload images and text used to brand their websites and documents.',
      },
      {
        group: 'Partner tools',
        text: 'Client Handover flow',
        details:
          'Simplified handing over a completed project: users upload images, documents, or videos that guide or inform the client.',
      },
      {
        group: 'Partner tools',
        text: 'Custom Templates management',
        details:
          'A dashboard where users manage the templates they made on Wix and monitor which sites were built from them.',
      },
      {
        group: 'Partner tools',
        text: 'Custom Apps management',
        details:
          'A dashboard where users manage their apps, submit them for review, and go on to sell them to other users.',
      },
      {
        group: 'Partner tools',
        text: 'Revenue share dashboards',
        details:
          'Dashboards where users track income from Wix template sales, custom app subscriptions, and other transactions.',
      },
      { group: 'Operations tooling', text: 'Marketplace back office for partner administration' },
      { group: 'Operations tooling', text: 'Partner dispute forms' },
    ],
    location: 'New York, NY',
    title: 'Software Engineer',
    startDate: 'April 2022',
    endDate: 'June 2026',
    bullets: [
      'Developed AI agent skills enabling Wix chatbots to recommend partner services and Wix offerings to users based on their conversation.',
      'Launched and developed the Wix Marketplace using Next.js, allowing thousands of partners to offer their services and custom-made templates for sale to the public.',
      'Designed and implemented backend-for-frontend services to aggregate data across internal microservices, and built the frontends that surfaced them, covering offers, invoicing, earnings tracking, client management, and project handoff.',
      'Built dashboards to monitor trends like project briefs submitted and premium subscription conversions to identify openings for new product offerings.',
      'Collaborated with PMs to scope and implement features, using feature flags to test outcomes and iterating based on results.',
    ],
  },
  {
    employer: 'Exactera',
    id: 'exactera',
    note: 'Formerly Crossborder Solutions',
    summary: 'Full-stack work on tax provision and transfer pricing software.',
    numbered: true,
    highlights: [
      { text: 'Amazon Lex chatbot' },
      {
        text: 'Angular to React migration',
        details: 'Moved a legacy product’s frontend to React, aligning coding standards across company repositories.',
      },
      { text: 'Transfer pricing features' },
      { text: 'Tax provision MVP', details: 'Helped build the new SaaS product from the start.' },
      {
        text: 'Roll-forward service',
        details:
          'A new service on AWS Lambda, SQS, and Terraform, including IAM roles and secrets across four infrastructure stacks, that carries data into the next year’s reports.',
      },
      {
        text: 'Calculations and provision features',
        details:
          'Solely designed and implemented tax and exchange rate management across the full stack. Also built entity completion status and further calculations.',
      },
    ],
    location: 'New York, NY',
    title: 'Full Stack Engineer',
    startDate: 'November 2020',
    endDate: 'March 2022',
    bullets: [
      'Delivered multiple features across a new tax provision SaaS product and a transfer pricing product, including an Amazon Lex chatbot implementation and entity completion status spanning UI, APIs, database, and permissions across 4 stacks.',
      'Solely designed and implemented tax and exchange rate management across the full stack, building UI components, REST APIs, and database migrations spanning three repositories.',
      "Architected and stood up a service from scratch using AWS Lambda, SQS, and Terraform, including IAM roles and secrets configuration across four infrastructure stacks that allowed users to roll relevant data into subsequent years' reports.",
      'Wrote SQL migration scripts to update rates for taxes and other regulatory standards for government compliance reports.',
    ],
  },
  {
    employer: 'JumboCode',
    id: 'jumbocode',
    resume: false,
    note: 'Partly volunteer',
    summary: 'Student club building software for nonprofits.',
    highlights: [
      { text: 'React components mapping resource centers across the United States with Google Maps' },
    ],
    location: 'Medford, MA',
    title: 'Front End Intern',
    startDate: 'September 2018',
    endDate: 'May 2019',
    bullets: [
      'Built React components displaying information on resource centers across the United States using the Google Maps platform.',
    ],
  },
  {
    employer: 'OpenWeb',
    id: 'openweb',
    note: 'Formerly Spot.IM',
    highlights: [
      { text: 'Marketing dashboard identifying trends across the platform (Node.js, PostgreSQL, Watson NLU, React, Redux)' },
    ],
    location: 'New York, NY',
    title: 'Research and Development Intern',
    startDate: 'July 2018',
    endDate: 'August 2018',
    bullets: [
      'Built a marketing dashboard identifying trends across the OpenWeb platform using NodeJS, PostgreSQL, Watson Natural Language Understanding, React, and Redux.',
    ],
  },
  {
    id: 'insight-venture-partners',
    resume: false,
    employer: 'Insight Venture Partners',
    location: 'New York, NY',
    title: 'Database Intern',
    startDate: 'May 2015',
    endDate: 'July 2015',
    bullets: [],
  },
];

export const education: EducationEntry[] = [
  {
    school: 'Tufts University',
    location: 'Medford, MA',
    degree: 'Bachelor of Science in Computer Science',
    year: '2019',
  },
];
