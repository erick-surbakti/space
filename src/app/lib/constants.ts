
export const SITE_CONFIG = {
  name: 'Erick Surbakti',
  title: 'ErickSpace',
  domain: 'ericksurbakti.space',
  email: 'ericksurbaktii@gmail.com',
  github: 'https://github.com/erick-surbakti',
  twitter: 'https://instagram.com/ericksurbaktii',
  linkedin: 'https://www.linkedin.com/in/erick-malem-ate-surbakti/',
  bio: 'Software Engineer & Computer Science student building high-performance digital ecosystems. This is my professional portfolio and technical playground.',
  principles: [
    {
      title: 'Engineering Rigor',
      description: 'Applying fundamental CS principles to build predictable, high-concurrency systems.'
    },
    {
      title: 'The Playground Mindset',
      description: 'Constant experimentation with emerging tech to stay ahead of the curve.'
    },
    {
      title: 'Systems Architecture',
      description: 'Designing modular, scalable structures that solve real-world problems.'
    }
  ],
  techStack: [
    'Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'AWS', 'Python', 'Tailwind CSS', 'Framer Motion', 'Genkit'
  ]
};

export const PROJECTS = [
  {
    slug: 'Agriculture AI',
    title: 'TU-AI',
    description: 'A real-time analytics engine processing millions of events daily with minimal latency. Built to demonstrate high-throughput data handling.',
    tags: ['Next.js', 'PostgreSQL'],
    github: 'https://github.com/erick-surbakti/tu-ai',
    live: 'https://tu-ai.vercel.app',
    image: 'https://picsum.photos/seed/proj2/800/600',
    featured: true
  },
  {
    slug: 'Bruteforce Simulator',
    title: 'Bruteforce Simulator',
    description: 'A playground experiment integrating LLMs for workspace automation, showcasing practical GenAI implementation in productivity tools.',
    tags: ['Python', 'FastAPI', 'React', 'Genkit'],
    github: 'https://github.com/erick-surbakti/TU-AI',
    live: 'https://passimu-bruteforcesimulator.vercel.app/',
    image: 'https://picsum.photos/seed/proj2/800/600',
    featured: true
  },
  {
    slug: 'Ongoing Uploaded',
    title: 'Ongoing',
    description: '.',
    tags: ['Ongoing'],
    github: 'https://github.com/erick-surbakti/',
    live: 'https:/ericksurbakti.xyz',
    image: 'https://picsum.photos/seed/proj2/800/600',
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
