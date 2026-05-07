
import { Metadata } from 'next';
import { PROJECTS } from '@/app/lib/constants';
import { Button } from '@/components/ui/button';
import { Github, ExternalLink, Search } from 'lucide-react';
import Image from 'next/image';
import { Input } from '@/components/ui/input';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'A showcase of my latest engineering projects and scalable applications.',
};

export default function ProjectsPage() {
  return (
    <div className="py-12 space-y-16">
      <header className="max-w-2xl">
        <h1 className="font-headline font-bold text-5xl mb-6">Project Archive</h1>
        <p className="text-xl text-muted-foreground">
          A collection of systems, applications, and tools I've built to solve complex problems.
        </p>
      </header>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
          {['All', 'Fullstack', 'Frontend', 'Backend', 'AI'].map(cat => (
            <Button key={cat} variant={cat === 'All' ? 'default' : 'outline'} size="sm" className="rounded-full">
              {cat}
            </Button>
          ))}
        </div>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search projects..." className="pl-10 rounded-full border-border bg-card/50" />
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project) => (
          <div key={project.slug} className="group rounded-3xl border border-border bg-card/50 overflow-hidden flex flex-col hover:border-primary/40 transition-all">
            <div className="relative aspect-video">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform group-hover:scale-105"
                data-ai-hint="project thumbnail"
              />
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <div className="flex gap-2 mb-4 flex-wrap">
                {project.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-primary/70 bg-primary/5 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="font-headline font-bold text-xl mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
              <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-grow">{project.description}</p>
              <div className="flex gap-4">
                <a href={project.github} className="text-muted-foreground hover:text-primary transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href={project.live} className="text-muted-foreground hover:text-primary transition-colors">
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
