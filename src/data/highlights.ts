import { Highlight } from '@/types';

export const highlights: Highlight[] = [
  {
    category: 'community',
    period: '2026',
    title: 'KBU Hackathon',
    description:
      'Official Kasem Bundit University hackathon. I joined the IT team as staff and organizer, supporting the event platform and on-site operations.',
    image: '/highlights/hackathons/cover.png',
    href: '/highlights/kbu-hackathon',
    hrefLabel: 'View event',
    slug: 'kbu-hackathon',
    details: [
      'Official hackathon event hosted by Kasem Bundit University.',
      'Web platform for event information, registration, team workspaces, submissions, gallery, and organizer panels.',
      'Hosted on the university server by the student team, with student-managed hosting, database backups, security checks, and university email setup.',
    ],
    contributions: [
      'Worked with the student IT team on coding, server hosting, university email setup, database backups, and security checks.',
      'Built and maintained platform features for event information, registration, and team workflows.',
      'Supported organizer and admin workflows during the event.',
    ],
    photos: [
      {
        src: '/highlights/hackathons/hackathon1.webp',
        alt: 'KBU Hackathon event photo',
        ratio: 960 / 1280,
      },
      {
        src: '/highlights/hackathons/hackathon2.webp',
        alt: 'KBU Hackathon event photo',
        ratio: 1280 / 960,
      },
      {
        src: '/highlights/hackathons/hackathon3.webp',
        alt: 'KBU Hackathon event photo',
        ratio: 1280 / 960,
      },
      {
        src: '/highlights/hackathons/hackathon4.jpeg',
        alt: 'KBU Hackathon event photo',
        ratio: 800 / 450,
      },
      {
        src: '/highlights/hackathons/hackathon5.jpeg',
        alt: 'KBU Hackathon event photo',
        ratio: 1280 / 825,
      },
      {
        src: '/highlights/hackathons/hackathon6.jpeg',
        alt: 'KBU Hackathon event photo',
        ratio: 720 / 1280,
      },
      {
        src: '/highlights/hackathons/hackathon7.jpeg',
        alt: 'KBU Hackathon event photo',
        ratio: 725 / 1280,
      },
      {
        src: '/highlights/hackathons/hackathon8.jpeg',
        alt: 'KBU Hackathon event photo',
        ratio: 726 / 1280,
      },
      {
        src: '/highlights/hackathons/hackathon9.jpeg',
        alt: 'KBU Hackathon event photo',
        ratio: 450 / 800,
      },
    ],
  },
  // {
  //   category: 'work',
  //   period: '2025–2026',
  //   title: 'Car Dealership Management App',
  //   description:
  //     'Production admin dashboard for a real client at Banana Coder — car inventory, employee records, expenses, and profit analytics.',
  //   image: '/projects/car-dealership/cover.png',
  //   href: 'https://7hrs-automobile.vercel.app',
  //   hrefLabel: 'Visit site',
  // },
  {
    category: 'builds',
    period: 'Current build',
    title: 'TCL Guide',
    description:
      'Local discovery platform for Tachileik, Myanmar, bringing scattered business listings into one searchable directory on Map.',
    image: '/projects/tcl-guide/cover.png',
    href: 'http://tcl-guide.vercel.app',
    hrefLabel: 'Visit site',
  },
  {
    category: 'community',
    period: 'Ongoing',
    title: 'One Project, One Month',
    description:
      'A month-long collaborative build community — shipped the backend for the Utility Management System with the team.',
    image: '/experiences/one.png',
    href: 'https://github.com/One-Project-One-Month',
    hrefLabel: 'View org',
  },
];
