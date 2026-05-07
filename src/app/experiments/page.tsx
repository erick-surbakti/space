
"use client";

import * as React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Microscope, Cpu, Layers, Zap, Database, Globe } from 'lucide-react';

export default function ExperimentsPage() {
  const experiments = [
    {
      title: "Edge Cache Strategies",
      description: "Analyzing latency reductions using stale-while-revalidate patterns at the network edge.",
      icon: <Zap className="w-6 h-6 text-primary" />,
      status: "Active",
      tags: ["Next.js", "Vercel Edge"]
    },
    {
      title: "Real-time Delta Sync",
      description: "Implementing optimized CRDT algorithms for multi-region database synchronization.",
      icon: <Database className="w-6 h-6 text-accent" />,
      status: "In Development",
      tags: ["Go", "PostgreSQL"]
    },
    {
      title: "Visual Regression Testing",
      description: "Automated pipeline for detecting pixel-perfect UI shifts in complex CSS ecosystems.",
      icon: <Globe className="w-6 h-6 text-primary" />,
      status: "Archived",
      tags: ["CI/CD", "Playwright"]
    }
  ];

  return (
    <div className="py-12 space-y-24">
      <header className="max-w-3xl">
        <h1 className="font-headline font-bold text-5xl mb-6">Engineering Lab</h1>
        <p className="text-xl text-muted-foreground">
          A testing ground for architectural patterns and performance experiments. This space is dedicated to documenting the "how" behind scalable systems.
        </p>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {experiments.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="bg-card/30 border-border rounded-[2rem] h-full flex flex-col hover:border-primary/40 transition-all group">
              <CardHeader className="p-8 pb-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {exp.icon}
                </div>
                <CardTitle className="text-2xl font-headline font-bold">{exp.title}</CardTitle>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="secondary" className="text-[10px] uppercase tracking-widest">{exp.status}</Badge>
                </div>
              </CardHeader>
              <CardContent className="p-8 pt-4 space-y-6 flex-grow">
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase text-primary/70">{tag}</span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <section className="p-12 rounded-[3rem] bg-primary/5 border border-primary/10 text-center max-w-4xl mx-auto">
        <h2 className="text-2xl font-headline font-bold mb-4">The Philosophy of the Lab</h2>
        <p className="text-muted-foreground leading-relaxed">
          I treat software development as an iterative experiment. Every build is a chance to test 
          new abstractions, measure performance impact, and refine the ecosystem. No AI generation here—just 
          pure, human-centric engineering.
        </p>
      </section>
    </div>
  );
}
