
export const SITE_CONFIG = {
  name: 'Erick Surbakti',
  title: 'ErickSpace',
  domain: 'ericksurbakti.space',
  email: 'hello@ericksurbakti.space',
  github: 'https://github.com/ericksurbakti',
  twitter: 'https://twitter.com/ericksurbakti',
  linkedin: 'https://linkedin.com/in/ericksurbakti',
  bio: 'Computer Science student building scalable digital experiences.',
  principles: [
    {
      title: 'Scalability First',
      description: 'Designing systems that grow gracefully with load and complexity.'
    },
    {
      title: 'Performance Obsessed',
      description: 'Every millisecond counts. Optimization is a first-class citizen.'
    },
    {
      title: 'User-Centric Design',
      description: 'Technology should empower users, not confuse them.'
    }
  ],
  techStack: [
    'Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'AWS', 'Python', 'Tailwind CSS', 'Framer Motion'
  ]
};

export const PROJECTS = [
  {
    slug: 'nexus-analytics',
    title: 'Nexus Analytics',
    description: 'A real-time analytics engine processing millions of events daily with minimal latency.',
    tags: ['Next.js', 'Go', 'Redis', 'PostgreSQL'],
    github: 'https://github.com/ericksurbakti/nexus',
    live: 'https://nexus.ericksurbakti.space',
    image: 'https://picsum.photos/seed/proj1/800/600',
    featured: true
  },
  {
    slug: 'echo-ai',
    title: 'Echo AI',
    description: 'Conversational AI platform integrating multiple LLMs for seamless workspace automation.',
    tags: ['Python', 'FastAPI', 'React', 'OpenAI'],
    github: 'https://github.com/ericksurbakti/echo-ai',
    live: 'https://echo.ericksurbakti.space',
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
