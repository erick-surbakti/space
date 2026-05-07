
import { Hero } from '@/components/home/Hero';
import { TechStack } from '@/components/home/TechStack';
import { PROJECTS, BLOG_POSTS, SITE_CONFIG } from '@/app/lib/constants';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Github, ExternalLink } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="space-y-32 pb-20">
      <Hero />
      
      {/* Engineering Principles */}
      <section className="grid md:grid-cols-3 gap-8">
        {SITE_CONFIG.principles.map((principle, idx) => (
          <div key={idx} className="p-8 rounded-3xl bg-card/50 border border-border relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary/10 transition-colors" />
            <h3 className="font-headline font-bold text-2xl mb-4 group-hover:text-primary transition-colors">{principle.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{principle.description}</p>
          </div>
        ))}
      </section>

      {/* Featured Projects */}
      <section>
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="font-headline font-bold text-4xl mb-4">Featured Work</h2>
            <p className="text-muted-foreground">Recent project highlights from my engineering lab.</p>
          </div>
          <Button variant="ghost" asChild className="hidden sm:flex rounded-full">
            <Link href="/projects">View all <ArrowRight className="ml-2 w-4 h-4" /></Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.filter(p => p.featured).map((project) => (
            <div key={project.slug} className="group rounded-3xl overflow-hidden border border-border bg-card flex flex-col">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  data-ai-hint="software project"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div className="flex gap-2">
                    <Button size="sm" variant="secondary" asChild className="rounded-full">
                      <a href={project.github} target="_blank"><Github className="w-4 h-4 mr-2" /> Code</a>
                    </Button>
                    <Button size="sm" variant="default" asChild className="rounded-full">
                      <a href={project.live} target="_blank"><ExternalLink className="w-4 h-4 mr-2" /> Live</a>
                    </Button>
                  </div>
                </div>
              </div>
              <div className="p-8 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-primary/70 bg-primary/5 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-headline font-bold text-2xl group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-muted-foreground line-clamp-2">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <TechStack />

      {/* Blog Preview */}
      <section className="bg-card/30 border border-border rounded-[3rem] p-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-headline font-bold text-4xl mb-4">Latest Insights</h2>
            <p className="text-muted-foreground">Writings on engineering, performance, and modern web development.</p>
          </div>
          <div className="space-y-8">
            {BLOG_POSTS.map(post => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="block group p-8 rounded-3xl border border-border/50 hover:border-primary/50 hover:bg-card/50 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold text-primary/70 uppercase tracking-widest mb-2 block">{post.date} • {post.readingTime}</span>
                    <h3 className="font-headline font-bold text-2xl group-hover:text-primary transition-colors">{post.title}</h3>
                    <p className="text-muted-foreground mt-2 max-w-xl">{post.excerpt}</p>
                  </div>
                  <ArrowRight className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-all group-hover:translate-x-2" />
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button size="lg" variant="outline" asChild className="rounded-full border-white/10">
              <Link href="/blog">Explore all articles</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="text-center py-20">
        <h2 className="font-headline font-bold text-5xl md:text-6xl mb-8">Ready to build something <span className="text-gradient">epic</span>?</h2>
        <Button size="lg" asChild className="rounded-full h-14 px-10 text-lg glow-primary">
          <Link href="/contact">Start a conversation</Link>
        </Button>
      </section>
    </div>
  );
}
