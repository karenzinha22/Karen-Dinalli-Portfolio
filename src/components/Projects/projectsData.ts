import type { Project } from './types';

export const projects: Project[] = [
  {
    id: 'applicants',
    number: '01',
    name: 'APPLICANTS',
    statement: 'One mortgage case. Multiple applicants. One overlooked detail.',
    accent: 'dust',
    tags: ['Feature improvement', 'AI', 'Product design'],
    description: {
      paragraphs: [
        'How I redesigned a multi-applicant mortgage journey to help brokers spot missing information, reduce confusion and move forward with confidence.',
      ],
    },
    ctaLabel: 'VIEW CASE STUDY',
    ctaHref: '/projects/applicants',
    imageSrc: '/images/projects/applicants.png',
    imageAlt: 'Broker Portal personal details with two applicants and a 2026 editorial graphic',
  },
  {
    id: 'webportal',
    number: '02',
    name: 'WEBPORTAL',
    statement:
      "When everything is connected, finding your way shouldn't be complicated.",
    accent: 'vermilion',
    tags: ['Product strategy', 'IA', 'Product design'],
    description: {
      paragraphs: [
        'Web Portal is a strategic redesign of Ohpen’s client portal, turning a legacy interface into a fast, modern, and scalable experience.',
        [
          { text: 'Built on the same cloud-native architecture as the core platform, it is designed to ' },
          {
            text: 'make the experience more responsive and enable faster design iteration',
            highlight: true,
          },
          { text: ', and to address top client pain points.' },
        ],
      ],
    },
    ctaLabel: 'VIEW CASE STUDY',
    ctaHref: '/projects/webportal',
    imageSrc: '/images/projects/webportal.png',
    imageAlt: 'WebPortal interface mockup with editorial year graphic',
  },
  {
    id: 'midoffice',
    number: '03',
    name: 'MIDOFFICE',
    statement: 'Making a legacy mortgage platform feel less complicated.',
    accent: 'ochre',
    tags: ['Product design', 'UX research', 'Re-design'],
    description: {
      paragraphs: [
        'Redesigning the MidOffice Portal, a key platform supporting mortgage origination and contract variations.',
        [
          { text: 'The new experience was designed to ' },
          {
            text: 'streamline application processing and reduce errors',
            highlight: true,
          },
          {
            text: ', and to make underwriting workflows faster and more intuitive.',
          },
        ],
      ],
    },
    ctaLabel: 'VIEW CASE STUDY',
    ctaHref: '/projects/midoffice',
    imageSrc: '/images/projects/midoffice.png',
    imageAlt: 'MidOffice interface mockup with editorial year graphic',
  },
  {
    id: 'credit-manager',
    number: '04',
    name: 'CREDIT MANAGER',
    statement: 'Making the next step easier to see.',
    accent: 'dust',
    tags: ['Product design', 'UX research', 'New platform'],
    description: {
      paragraphs: [
        [
          { text: 'Designed Credit Manager 2.0 from scratch to ' },
          {
            text: 'support higher recovery rates and more efficient case handling',
            highlight: true,
          },
          { text: ', and to help customers stay on track with repayments.' },
        ],
      ],
    },
    ctaLabel: 'COMING SOON!',
    ctaIcon: false,
    imageSrc: '/images/projects/credit-manager.png',
    imageAlt: 'Credit Manager interface mockup with editorial year graphic',
  },
];

export const editorialQuotes = [
  'Good design earns trust: better questions, not perfect answers.',
  "I'm interested in the messy part before the interface becomes clean.",
  'Before designing the answer, I want to understand the question.',
];
