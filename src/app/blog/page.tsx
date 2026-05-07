
import { Metadata } from 'next';
import { BLOG_POSTS } from '@/app/lib/constants';
import Link from 'next/link';
import { ArrowRight, Clock, Calendar } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Writings on engineering, performance, and modern web development.',
};

export default function BlogPage() {
  return (
    <div className="py-12 space-y-16">
      <header className="max-w-2xl">
        <h1 className="font-headline font-bold text-5xl mb-6">Writings</h1>
        <p className="text-xl text-muted-foreground">
          Deep dives into software architecture, productivity systems, and the future of the web.
        </p>
      </header>

      <div className="grid gap-12">
        {BLOG_POSTS.map((post) => (
          <article key={post.slug} className="group grid md:grid-cols-[1fr_2fr] gap-8 items-start">
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-sm text-muted-foreground font-medium">
                <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {post.date}</span>
                <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {post.readingTime}</span>
              </div>
              <div className="hidden md:block w-full h-[1px] bg-border" />
            </div>
            <div className="space-y-4">
              <Link href={`/blog/${post.slug}`}>
                <h2 className="text-3xl font-headline font-bold group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
              </Link>
              <p className="text-lg text-muted-foreground leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
              <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-2 text-primary font-bold hover:underline pt-2">
                Read full article <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
