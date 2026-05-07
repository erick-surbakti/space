
import { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import { FileDown, Printer, Mail, MapPin, Globe } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Resume',
  description: 'The professional summary and career history of Erick Surbakti.',
};

export default function ResumePage() {
  return (
    <div className="py-12 max-w-4xl mx-auto space-y-16">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <h1 className="font-headline font-bold text-5xl mb-2">Resume</h1>
          <p className="text-xl text-muted-foreground">Professional Summary & Career History</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="rounded-xl border-white/10">
            <Printer className="w-4 h-4 mr-2" /> Print
          </Button>
          <Button className="rounded-xl glow-primary">
            <FileDown className="w-4 h-4 mr-2" /> Download PDF
          </Button>
        </div>
      </header>

      <div className="bg-card border border-border rounded-[2rem] p-12 space-y-12 shadow-2xl">
        {/* Header Info */}
        <div className="flex flex-wrap gap-x-8 gap-y-4 pb-12 border-b border-border">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Mail className="w-4 h-4 text-primary" /> hello@ericksurbakti.space
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4 text-primary" /> Remote / Global
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Globe className="w-4 h-4 text-primary" /> ericksurbakti.space
          </div>
        </div>

        {/* Experience Section */}
        <section className="space-y-8">
          <h2 className="text-sm font-bold uppercase tracking-widest text-primary">Work Experience</h2>
          <div className="space-y-12">
            <div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-2xl font-bold font-headline">Senior Software Engineer</h3>
                <span className="text-muted-foreground">2023 - Present</span>
              </div>
              <p className="text-primary font-bold mb-4">Vortex Systems</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground leading-relaxed">
                <li>Architected a real-time analytics pipeline processing 5M+ events daily using Go and Kafka.</li>
                <li>Reduced cloud infrastructure costs by 30% through container optimization and serverless migration.</li>
                <li>Mentored a team of 5 junior engineers in modern React patterns and TDD.</li>
              </ul>
            </div>

            <div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-2xl font-bold font-headline">Full Stack Developer</h3>
                <span className="text-muted-foreground">2021 - 2023</span>
              </div>
              <p className="text-primary font-bold mb-4">Launchpad Labs</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground leading-relaxed">
                <li>Developed 15+ production-ready SaaS platforms for early-stage startups.</li>
                <li>Implemented advanced SEO strategies resulting in a 200% increase in organic traffic for clients.</li>
                <li>Integrated AI features into customer support flows reducing ticket response time by 45%.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="space-y-8">
          <h2 className="text-sm font-bold uppercase tracking-widest text-primary">Education</h2>
          <div>
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-2xl font-bold font-headline">B.S. in Computer Science</h3>
              <span className="text-muted-foreground">2020 - 2024</span>
            </div>
            <p className="text-muted-foreground">Tech Institute of Excellence</p>
          </div>
        </section>

        {/* Skills */}
        <section className="space-y-8">
          <h2 className="text-sm font-bold uppercase tracking-widest text-primary">Technical Expertise</h2>
          <div className="flex flex-wrap gap-3">
            {['Next.js', 'React', 'Node.js', 'PostgreSQL', 'Docker', 'Kubernetes', 'AWS', 'Python', 'Go', 'TypeScript', 'Redis', 'Kafka', 'Framer Motion', 'Tailwind CSS'].map(skill => (
              <span key={skill} className="px-4 py-2 rounded-xl bg-background border border-border text-sm font-medium">
                {skill}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
