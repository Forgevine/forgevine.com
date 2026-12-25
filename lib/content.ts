import type { ProjectType } from '@/lib/contact-schema';

/**
 * Everything the homepage says about the work, in one place. Services,
 * engagements, and the form's project types refer to each other by slug/title
 * so the lists cannot drift apart.
 */

export interface Service {
  slug: string;
  title: ProjectType;
  description: string;
  /** End of the description that starts under a marker bar and is uncovered on scroll. */
  covered: string;
  bringUsInWhen: string[];
}

export const services: Service[] = [
  {
    slug: 'smart-contracts',
    title: 'Smart Contract Development',
    description:
      'Contracts written to be read, reviewed, and handed over. DeFi, NFTs, DAOs, and ',
    covered: 'the unpleasant edge cases in between.',
    bringUsInWhen: [
      'You have a design and need contracts someone else can audit.',
      'You have contracts and no longer trust them.',
      'An audit is coming and the code is not ready for it.',
    ],
  },
  {
    slug: 'dapps',
    title: 'dApp Development',
    description:
      'Full-stack decentralized apps with interfaces people can use without a tutorial. Wired end to end and ',
    covered: 'shipped quietly.',
    bringUsInWhen: [
      'The protocol works, but only its authors can use it.',
      'You need a product, not a demo.',
      'Wallet, data, and interface do not agree with each other.',
    ],
  },
  {
    slug: 'consulting',
    title: 'Web3 Consulting',
    description:
      'Architecture, tokenomics, and protocol design reviewed by people who have shipped it. ',
    covered: 'Straight answers, no theatre.',
    bringUsInWhen: [
      'You are about to commit to an architecture and want it challenged.',
      'The token model only works in the spreadsheet.',
      'You want a second opinion before you build.',
    ],
  },
  {
    slug: 'infrastructure',
    title: 'Blockchain Infrastructure',
    description:
      'Nodes, indexers, APIs, and tooling that stay up. Built to be ',
    covered: 'run by your team after we leave.',
    bringUsInWhen: [
      'Your indexer falls behind and nobody knows why.',
      'You depend on an endpoint you do not control.',
      'Someone on your team became the on-call by accident.',
    ],
  },
];

export interface Engagement {
  index: string;
  label: string;
  scope: string;
  status: string;
  progress: number;
  /** Slugs of the services this engagement draws on. */
  services: string[];
}

export const engagements: Engagement[] = [
  {
    index: '01',
    label: 'Private DeFi protocol',
    scope: 'Smart contracts · audit prep',
    status: 'Building',
    progress: 65,
    services: ['smart-contracts'],
  },
  {
    index: '02',
    label: 'Unannounced L2',
    scope: 'dApp · indexer · infrastructure',
    status: 'In review',
    progress: 85,
    services: ['dapps', 'infrastructure'],
  },
  {
    index: '03',
    label: 'Confidential client',
    scope: 'Architecture · discovery',
    status: 'Discovery',
    progress: 30,
    services: ['consulting'],
  },
];

export const disclosures = [
  { label: 'Public case studies', value: 'None', note: 'by design' },
  { label: 'Client names', value: 'Under NDA' },
  { label: 'References', value: 'On request', note: 'privately' },
  { label: 'Work in progress', value: 'Redacted', note: 'see status', href: '#status' },
];

export const stages = [
  {
    title: 'Embed',
    text: 'We plug into your team as a quiet extension of it. The NDA is there from the first call.',
  },
  {
    title: 'Build',
    text: 'Contracts, app, infrastructure. Written to be read and reviewed, wired end to end.',
  },
  {
    title: 'Harden',
    text: 'The unpleasant edge cases, the audit prep, the parts nobody asked about.',
  },
  {
    title: 'Hand over',
    text: 'Built to be run by your team. You take the credit, and you decide when to say so.',
  },
];

/** The first question, about clients, is answered with marker bars in QuestionsSection. */
export const questions = [
  {
    question: 'When does the NDA start?',
    answer: 'With the first call. Nothing you send through the form is published either.',
  },
  { question: 'Who does the work?', answer: 'Seniors only.' },
  {
    question: 'Can it ship under our name?',
    answer:
      'Yes. Delivery is white-label, with no public footprint until you decide to launch.',
  },
  {
    question: 'What if we need something you don’t do?',
    answer: 'We will tell you, and tell you who to talk to instead.',
  },
  {
    question: 'Do we need a deck, or a spec?',
    answer: 'No. Rough is fine. Tell us what you are building.',
  },
  {
    question: 'Can we talk about it once it is live?',
    answer: 'It is yours to announce. We stay in the background.',
  },
  { question: 'How soon do you answer?', answer: 'Within two business days.' },
];

export const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#how-we-work', label: 'How we work' },
  { href: '#status', label: 'In progress' },
  { href: '#contact', label: 'Contact' },
];

export const contactEmail = 'contact@forgevine.com';
