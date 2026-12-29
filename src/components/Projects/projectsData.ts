import type { Project } from './types';

export const projects: Project[] = [
  {
    id: 'applicants',
    number: '01',
    name: 'APPLICANTS',
    metadata: 'OHPEN · PRODUCT DESIGNER',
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
    metadata: 'OHPEN · PRODUCT DESIGNER',
    statement: "When everything connects, finding your way shouldn't be hard.",
    accent: 'vermilion',
    tags: ['Product strategy', 'IA', 'Product design'],
    description: {
      paragraphs: [
        "Reimagining the client experience through the transformation of Ohpen's legacy Web Portal.",
        'I worked on evolving an outdated interface into a modern, scalable platform, addressing usability challenges and creating a stronger foundation for future product development.',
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
    metadata: 'OHPEN · PRODUCT DESIGNER',
    statement: 'Making a legacy mortgage platform feel less complicated.',
    accent: 'ochre',
    tags: ['Feature improvement', 'AI', 'Product design'],
    description: {
      paragraphs: [
        'When underwriters got lost in fragmented workflows, unnecessary steps and hard-to-find information, I took on the challenge of redesigning the legacy MidOffice platform to make everyday mortgage operations simpler and more intuitive.',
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
    metadata: 'OHPEN · PRODUCT DESIGNER',
    statement: 'Making the next step easier to see.',
    accent: 'dust',
    tags: ['UX research', 'Product design', 'UI design'],
    description: {
      paragraphs: [
        'Designed Credit Manager 2.0 from scratch to support higher recovery rates and more efficient case handling, and to help customers stay on track with repayments.',
      ],
    },
    ctaLabel: 'COMING SOON!',
    ctaIcon: false,
    imageSrc: '/images/projects/credit-manager.png',
    imageAlt: 'Credit Manager interface mockup with editorial year graphic',
  },
];

export const homeProjects = projects.filter(
  (project) => project.id !== 'credit-manager',
);

export const editorialQuotes = [
  'Good design earns trust: better questions, not perfect answers.',
  "I'm interested in the messy part before the interface becomes clean.",
  'Before designing the answer, I want to understand the question.',
];
