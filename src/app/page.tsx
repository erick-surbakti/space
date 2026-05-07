
import { Hero } from '@/components/home/Hero';
import { TechStack } from '@/components/home/TechStack';
import { PROJECTS, BLOG_POSTS, SITE_CONFIG } from '@/app/lib/constants';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Github, Microscope, Cpu, Layers } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="space-y-32 pb-20">
      <Hero />
      
      {/* Core Philosophies */}
      <section aria-label="Core Principles" className="grid md:grid-cols-3 gap-6">
        {SITE_CONFIG.principles.map((principle, idx) => (
          <div key={idx} className="p-8 rounded-2xl bg-card/40 border border-border group hover:border-primary/30 transition-all">
            <div className="mb-6 w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center border border-primary/10 group-hover:scale-110 transition-transform">
              {idx === 0 ? <Cpu className="w-6 h-6 text-primary" /> : 
               idx === 1 ? <Layers className="w-6 h-6 text-primary" /> : 
               <Microscope className="w-6 h-6 text-primary" />}
            </div>
            <h3 className="font-headline font-bold text-xl mb-3">{principle.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{principle.description}</p>
          </div>
        ))}
      </section>

      {/* Engineering Portfolio */}
      <section aria-label="Portfolio Highlights">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div>
            <h2 className="font-headline font-bold text-3xl mb-3">Portfolio Highlights</h2>
            <p className="text-muted-foreground">Architecting scalable, production-ready systems.</p>
          </div>
          <Button variant="outline" asChild className="rounded-xl border-border">
            <Link href="/projects">Full Archive <ArrowRight className="ml-2 w-4 h-4" /></Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.filter(p => p.featured).slice(0, 2).map((project) => (
            <article key={project.slug} className="group rounded-2xl overflow-hidden border border-border bg-card/50 flex flex-col hover:border-primary/20 transition-all">
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={project.image}
                  alt={`${project.title} - ${project.description}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  data-ai-hint="software project"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent flex items-end p-6">
                  <div className="flex gap-2">
                    <Button size="sm" variant="secondary" asChild className="rounded-lg h-8">
                      <a href={project.github} target="_blank" rel="noopener noreferrer"><Github className="w-3.5 h-3.5 mr-2" /> Source</a>
                    </Button>
                  </div>
                </div>
              </div>
              <div className="p-8 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-primary/70 bg-primary/5 px-2 py-0.5 rounded border border-primary/10">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-headline font-bold text-2xl group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <TechStack />

      {/* Latest Writings */}
      <section aria-label="Latest Articles" className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-headline font-bold text-3xl mb-3">Technical Insights</h2>
          <p className="text-muted-foreground">Documenting the process of engineering excellence.</p>
        </div>
        <div className="space-y-4">
          {BLOG_POSTS.map(post => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block group p-6 rounded-2xl border border-border/60 hover:border-primary/40 hover:bg-card/30 transition-all"
            >
              <div className="flex items-center justify-between gap-6">
                <div className="space-y-1">
                  <h3 className="font-headline font-bold text-xl group-hover:text-primary transition-colors">{post.title}</h3>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="font-bold uppercase tracking-widest">{post.date}</span>
                    <span>•</span>
                    <span>{post.readingTime}</span>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-all group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button variant="ghost" asChild className="rounded-full text-muted-foreground hover:text-foreground">
            <Link href="/blog">Browse all articles</Link>
          </Button>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="text-center py-20 border-y border-border/50 bg-primary/[0.02]">
        <h2 className="font-headline font-bold text-4xl md:text-5xl mb-8">Building for the next <span className="text-primary italic">web</span>.</h2>
        <Button size="lg" asChild className="rounded-xl h-14 px-10 text-lg shadow-xl shadow-primary/10">
          <Link href="/contact">Collaborate with me</Link>
        </Button>
      </section>
    </div>
  );
}
