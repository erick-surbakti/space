
"use client";

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, ChevronDown, Terminal } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-[70vh] flex flex-col items-center justify-center text-center pt-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8 max-w-4xl"
      >
        <div className="flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-card/50 text-xs font-bold text-muted-foreground tracking-wider uppercase">
            <Terminal className="w-3.5 h-3.5 text-primary" />
            Engineering Portfolio & Experimental Lab
          </div>

          <h1 className="font-headline font-bold text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[1.05]">
            Engineering <br />
            <span className="text-primary">Ecosystems</span>
          </h1>
        </div>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          I'm <span className="text-foreground font-semibold">Erick Surbakti</span>, a Software Engineer focused on building robust, scalable systems and documenting my technical experiments. & The website is *Still Ongoing*
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Button size="lg" asChild className="rounded-xl h-12 px-8 text-base shadow-lg shadow-primary/10">
            <Link href="/projects">
              Recent Projects <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="rounded-xl h-12 px-8 text-base border-border hover:bg-card">
            <Link href="/experiments">Enter the Lab</Link>
          </Button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <ChevronDown className="w-5 h-5 text-muted-foreground/50 animate-bounce" />
      </motion.div>
    </section>
  );
}
