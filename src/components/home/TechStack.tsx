
import { SITE_CONFIG } from '@/app/lib/constants';
import { Badge } from '@/components/ui/badge';

export function TechStack() {
  return (
    <section className="py-20">
      <div className="text-center mb-12">
        <h2 className="font-headline font-bold text-3xl mb-4">Core Ecosystem</h2>
        <p className="text-muted-foreground">The battle-tested technologies I use to build robust applications.</p>
      </div>
      
      <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
        {SITE_CONFIG.techStack.map((tech) => (
          <div
            key={tech}
            className="px-6 py-3 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all hover:-translate-y-1 cursor-default group"
          >
            <span className="font-medium group-hover:text-primary transition-colors">{tech}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
