
import { MetadataRoute } from 'next';
import { BLOG_POSTS, PROJECTS } from '@/app/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://ericksurbakti.space';

  const blogUrls = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const projectUrls = PROJECTS.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const routes = ['', '/about', '/projects', '/blog', '/contact', '/resume', '/uses'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  return [...routes, ...blogUrls, ...projectUrls];
}
