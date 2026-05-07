
export const SITE_CONFIG = {
  name: 'Erick Surbakti',
  title: 'ErickSpace',
  domain: 'ericksurbakti.space',
  email: 'ericksurbaktii@gmail.com',
  github: 'https://github.com/erick-surbakti',
  twitter: 'https://instagram.com/ericksurbaktii',
  linkedin: 'https://www.linkedin.com/in/erick-malem-ate-surbakti/',
  bio: 'Software Engineer & Ecosystem Architect. Building robust, scalable digital infrastructures with an engineering-first mindset.',
  principles: [
    {
      title: 'Structural Integrity',
      description: 'Designing modular, predictable architectures that stand the test of high traffic and scale.'
    },
    {
      title: 'Performance Centric',
      description: 'Obsessed with latency, Core Web Vitals, and the efficiency of every byte sent to the client.'
    },
    {
      title: 'The Lab Mentality',
      description: 'Treating development as a series of experiments to push the boundaries of modern web engineering.'
    }
  ],
  techStack: [
    'Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'AWS', 'Python', 'Go', 'Tailwind CSS', 'Framer Motion'
  ]
};

export const PROJECTS = [
  {
    slug: 'agriculture-ai',
    title: 'TU-AI',
    description: 'A real-time analytics engine for modern agriculture. Processing sensor data to provide actionable environmental insights.',
    tags: ['Next.js', 'PostgreSQL', 'IoT'],
    github: 'https://github.com/erick-surbakti/tu-ai',
    live: 'https://tu-ai.vercel.app',
    image: 'https://picsum.photos/seed/proj-tuai/800/600',
    featured: true
  },
  {
    slug: 'bruteforce-simulator',
    title: 'Passimu',
    description: 'A cybersecurity education tool designed to simulate brute-force attacks and demonstrate password entropy.',
    tags: ['Python', 'FastAPI', 'React'],
    github: 'https://github.com/erick-surbakti/TU-AI',
    live: 'https://passimu-bruteforcesimulator.vercel.app/',
    image: 'https://picsum.photos/seed/proj-passimu/800/600',
    featured: true
  },
  {
    slug: 'ongoing-nexus',
    title: 'Projectile',
    description: 'A centralized dashboard for managing diverse digital assets and monitoring distributed system health.',
    tags: ['Fullstack', 'Real-time'],
    github: 'https://github.com/erick-surbakti/',
    live: 'https://ericksurbakti.xyz',
    image: 'https://picsum.photos/seed/proj-nexus/800/600',
    featured: true
  }
];

export const BLOG_POSTS = [
  {
    slug: 'the-future-of-scalable-frontends',
    title: 'The Future of Scalable Frontends',
    date: '2024-03-15',
    excerpt: 'Exploring how Micro-Frontends and Server Components are reshaping our build architectures.',
    readingTime: '8 min read'
  },
  {
    slug: 'optimizing-nextjs-for-max-performance',
    title: 'Optimizing Next.js for Max Performance',
    date: '2024-02-28',
    excerpt: 'Deep dive into Core Web Vitals and how to achieve a perfect 100 Lighthouse score.',
    readingTime: '12 min read'
  }
];
