"use client";

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { generateImageExperiment } from '@/ai/flows/ai-tool-interaction-flow';
import { generateProjectBlueprint, type ProjectBlueprintOutput } from '@/ai/flows/project-architect-flow';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Wand2, Sparkles, Box, Rocket, Lightbulb, Image as ImageIcon } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

export default function ExperimentsPage() {
  const { toast } = useToast();
  
  // Image Gen State
  const [imgPrompt, setImgPrompt] = React.useState('');
  const [imgLoading, setImgLoading] = React.useState(false);
  const [generatedImage, setGeneratedImage] = React.useState<string | null>(null);

  // Architect State
  const [topic, setTopic] = React.useState('');
  const [archLoading, setArchLoading] = React.useState(false);
  const [blueprint, setBlueprint] = React.useState<ProjectBlueprintOutput | null>(null);

  const handleGenerateImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imgPrompt) return;
    setImgLoading(true);
    try {
      const result = await generateImageExperiment({ prompt: imgPrompt });
      setGeneratedImage(result.imageUrl);
      toast({ title: "Visual Created", description: "AI has rendered your concept." });
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Visual generation failed." });
    } finally {
      setImgLoading(false);
    }
  };

  const handleGenerateBlueprint = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic) return;
    setArchLoading(true);
    try {
      const result = await generateProjectBlueprint({ topic });
      setBlueprint(result);
      toast({ title: "Blueprint Drafted", description: "The AI Architect has finished the design." });
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Architectural failure." });
    } finally {
      setArchLoading(false);
    }
  };

  return (
    <div className="py-12 space-y-24">
      <header className="max-w-2xl">
        <h1 className="font-headline font-bold text-5xl mb-6">The Lab</h1>
        <p className="text-xl text-muted-foreground">
          A testing ground for Generative AI integration. Here, we build tools that don't just process data, but create new concepts.
        </p>
      </header>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Project Architect */}
        <Card className="bg-card/30 border-border rounded-[2rem] overflow-hidden flex flex-col">
          <CardHeader className="p-8 pb-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
              <Rocket className="text-primary w-6 h-6" />
            </div>
            <CardTitle className="text-3xl font-headline font-bold">Project Architect</CardTitle>
            <CardDescription>
              Input a topic to generate a full technical project blueprint.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8 pt-4 space-y-6 flex-grow">
            <form onSubmit={handleGenerateBlueprint} className="flex gap-2">
              <Input
                placeholder="e.g. Sustainable Energy, Retro Gaming..."
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="rounded-xl bg-background/50 border-border"
              />
              <Button type="submit" disabled={archLoading} className="rounded-xl px-6">
                {archLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Lightbulb className="w-5 h-5" />}
              </Button>
            </form>

            <AnimatePresence mode="wait">
              {blueprint ? (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6 p-6 rounded-2xl bg-background/40 border border-border"
                >
                  <div>
                    <h3 className="text-xl font-bold font-headline text-primary mb-2">{blueprint.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{blueprint.description}</p>
                  </div>
                  
                  <div className="space-y-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Stack</span>
                    <div className="flex flex-wrap gap-2">
                      {blueprint.techStack.map(s => <Badge key={s} variant="secondary">{s}</Badge>)}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">MVP Features</span>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      {blueprint.keyFeatures.map((f, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Box className="w-4 h-4 mt-0.5 text-primary/50 shrink-0" /> {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    className="w-full rounded-xl border-primary/20 hover:bg-primary/5"
                    onClick={() => {
                      setImgPrompt(blueprint.visualPrompt);
                      toast({ title: "Prompt Copied", description: "Use this in the Visual Gen tool below!" });
                    }}
                  >
                    Use Visual Prompt <Sparkles className="ml-2 w-4 h-4" />
                  </Button>
                </motion.div>
              ) : (
                <div className="h-48 flex flex-col items-center justify-center text-center p-8 border border-dashed border-border rounded-2xl">
                  <Rocket className="w-10 h-10 text-muted-foreground/20 mb-4" />
                  <p className="text-sm text-muted-foreground">The Architect is waiting for a topic</p>
                </div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>

        {/* Neural Visualizer */}
        <Card className="bg-card/30 border-border rounded-[2rem] overflow-hidden flex flex-col">
          <CardHeader className="p-8 pb-4">
            <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
              <ImageIcon className="text-accent w-6 h-6" />
            </div>
            <CardTitle className="text-3xl font-headline font-bold">Neural Visualizer</CardTitle>
            <CardDescription>
              Turn text into high-fidelity imagery using Imagen 4.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8 pt-4 space-y-6 flex-grow">
            <form onSubmit={handleGenerateImage} className="flex gap-2">
              <Input
                placeholder="Describe a futuristic UI..."
                value={imgPrompt}
                onChange={(e) => setImgPrompt(e.target.value)}
                className="rounded-xl bg-background/50 border-border"
              />
              <Button type="submit" disabled={imgLoading} className="rounded-xl px-6 bg-accent hover:bg-accent/90">
                {imgLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
              </Button>
            </form>

            <div className="relative aspect-video rounded-2xl bg-black/40 border border-border flex items-center justify-center overflow-hidden">
              {generatedImage ? (
                <Image
                  src={generatedImage}
                  alt="AI Generated"
                  fill
                  className="object-cover animate-in fade-in duration-1000"
                />
              ) : (
                <div className="text-center p-8">
                  <ImageIcon className="w-10 h-10 text-muted-foreground/20 mx-auto mb-4" />
                  <p className="text-sm text-muted-foreground">Visuals will manifest here</p>
                </div>
              )}
              {imgLoading && (
                <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
                  <div className="relative">
                    <Loader2 className="w-12 h-12 animate-spin text-accent" />
                    <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-accent animate-pulse" />
                  </div>
                  <span className="text-xs font-bold tracking-widest uppercase text-accent">Rendering Concept</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <section className="p-12 rounded-[3rem] bg-primary/5 border border-primary/10 text-center max-w-4xl mx-auto">
        <h2 className="text-2xl font-headline font-bold mb-4">Why AI in an Engineering Lab?</h2>
        <p className="text-muted-foreground leading-relaxed">
          The goal isn't to replace the engineer, but to augment the creative process. These experiments 
          leverage <strong>Genkit</strong> for structured LLM interaction and <strong>Server Actions</strong> 
          for secure execution. It's about moving from "What can I build?" to "How fast can I prototype it?"
        </p>
      </section>
    </div>
  );
}
