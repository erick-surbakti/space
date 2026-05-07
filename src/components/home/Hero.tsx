
"use client";

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-[80vh] flex flex-col items-center justify-center text-center pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="space-y-6 max-w-4xl"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-xs font-medium text-primary mb-4">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Available for new opportunities
        </div>

        <h1 className="font-headline font-bold text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[1.1]">
          Building <span className="text-gradient">Scalable</span> <br />
          Digital Experiences
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-medium">
          Computer Science student and full-stack engineer specialized in high-performance web ecosystems.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-8">
          <Button size="lg" asChild className="rounded-full h-12 px-8 text-base glow-primary">
            <Link href="/projects">
              Explore Projects <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-full h-12 px-8 text-base border-white/10 hover:bg-white/5">
            <Link href="/about">Learn More</Link>
          </Button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Scroll</span>
        <ChevronDown className="w-4 h-4 text-primary animate-bounce" />
      </motion.div>
    </section>
  );
}
