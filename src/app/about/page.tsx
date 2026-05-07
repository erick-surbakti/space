
import { Metadata } from 'next';
import Image from 'next/image';
import { SITE_CONFIG } from '@/app/lib/constants';
import { Badge } from '@/components/ui/badge';
import { Briefcase, GraduationCap, MapPin, ExternalLink } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn more about Erick Surbakti, his engineering principles, and journey.',
};

export default function AboutPage() {
  return (
    <div className="py-12 space-y-24">
      <section className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="font-headline font-bold text-5xl md:text-6xl">
            Software Engineer & <br />
            <span className="text-primary">Ecosystem Architect</span>
          </h1>
          <div className="flex items-center gap-4 text-muted-foreground">
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Global / Remote</span>
            <span className="flex items-center gap-2"><GraduationCap className="w-4 h-4" /> CS Undergrad</span>
          </div>
          <p className="text-xl text-muted-foreground leading-relaxed">
            I am Erick Surbakti, a Computer Science student dedicated to building high-performance, 
            scalable digital products. My work focuses on the intersection of engineering efficiency 
            and exceptional user experience.
          </p>
          <div className="flex flex-wrap gap-2">
            {['Architect', 'Problem Solver', 'Open Source Contributor', 'Tech Optimist'].map(role => (
              <Badge key={role} variant="secondary" className="rounded-full px-4 py-1">
                {role}
              </Badge>
            ))}
          </div>
        </div>
        <div className="relative aspect-square rounded-[3rem] overflow-hidden border border-border glow-primary">
          <Image
            src="https://picsum.photos/seed/erick-avatar/800/800"
            alt="Erick Surbakti"
            fill
            className="object-cover"
            data-ai-hint="portrait man"
          />
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-20">
        <div className="space-y-8">
          <h2 className="font-headline font-bold text-3xl border-b border-border pb-4">Engineering Journey</h2>
          <div className="space-y-12">
            {[
              {
                role: 'Senior Software Engineer',
                company: 'Vortex Systems',
                period: '2023 - Present',
                description: 'Leading the development of a real-time data orchestration platform used by Fortune 500 companies.'
              },
              {
                role: 'Full Stack Developer',
                company: 'Launchpad Labs',
                period: '2021 - 2023',
                description: 'Engineered responsive web applications and scalable API backends for various tech startups.'
              }
            ].map((exp, i) => (
              <div key={i} className="relative pl-8 border-l border-border">
                <div className="absolute top-0 left-[-5px] w-[10px] h-[10px] rounded-full bg-primary" />
                <span className="text-xs font-bold text-primary/70 uppercase tracking-widest">{exp.period}</span>
                <h3 className="text-xl font-bold font-headline mt-1">{exp.role}</h3>
                <p className="text-muted-foreground mb-4">{exp.company}</p>
                <p className="text-muted-foreground/80 leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <h2 className="font-headline font-bold text-3xl border-b border-border pb-4">Core Principles</h2>
          <div className="grid gap-6">
            {SITE_CONFIG.principles.map((principle, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-card border border-border group hover:border-primary/50 transition-colors">
                <h3 className="font-bold text-xl mb-2 group-hover:text-primary transition-colors">{principle.title}</h3>
                <p className="text-muted-foreground text-sm">{principle.description}</p>
              </div>
            ))}
          </div>
          
          <div className="p-8 rounded-[2rem] bg-primary/5 border border-primary/20 mt-8">
            <h3 className="font-headline font-bold text-xl mb-4">Let's collaborate</h3>
            <p className="text-muted-foreground mb-6">Currently open to consulting, open-source projects, and full-time roles.</p>
            <a href={`mailto:${SITE_CONFIG.email}`} className="inline-flex items-center gap-2 text-primary font-bold hover:underline">
              Get in touch <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
