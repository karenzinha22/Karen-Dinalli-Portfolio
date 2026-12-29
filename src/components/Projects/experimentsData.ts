export type Experiment = {
  id: string;
  name: string;
  metadata?: string;
  year: string;
  title: string;
  body: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
};

export const experiments: Experiment[] = [
  {
    id: 'nomacred',
    name: 'NOMACRED',
    year: '2021',
    title: 'Building a lead-generation landing page.',
    body: 'A dedicated landing page designed to capture qualified leads, improve content discoverability, and increase user engagement.',
    imageSrc: '/images/projects/nomacred.png',
    imageAlt: 'NomaCred landing page shown on a laptop against a glass building',
    href: 'https://www.behance.net/gallery/111394423/NomaCred',
  },
  {
    id: 'mywave',
    name: 'MYWAVE',
    metadata: 'FINAL PROJECT · UX/UI DESIGNER',
    year: '2021',
    title: 'Turning tides into experiences.',
    body: 'A surf app made by surfers, for surfers, connecting user needs with tide, forecast and community.',
    imageSrc: '/images/projects/mywave-playground.png',
    imageAlt: 'MyWave surf app screens showing a welcome view and a forecast feed',
    href: 'https://www.behance.net/gallery/112756523/My-Wave',
  },
  {
    id: 'marbefit',
    name: 'MARBEFIT',
    metadata: 'MARBEFIT · UX/UI DESIGNER',
    year: '2021',
    title: 'A product that helps users actually follow their fitness plan.',
    body: 'Habit-building through intelligent nudges, progress visualisation and accountability.',
    imageSrc: '/images/projects/marbefit-playground.jpg',
    imageAlt: 'MarbeFit app screens showing a weekly workout plan and progress',
    href: 'https://www.behance.net/gallery/252467261/Marbe-Fit',
  },
];

export const playgroundExperiments: Experiment[] = ['marbefit', 'mywave']
  .map((id) => experiments.find((item) => item.id === id))
  .filter((item): item is Experiment => item !== undefined);
