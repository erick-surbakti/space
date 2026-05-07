
"use client";

import * as React from 'react';
import { motion } from 'framer-motion';
import { generateImageExperiment } from '@/ai/flows/ai-tool-interaction-flow';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Wand2, Sparkles, Code2, Microscope } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

export default function ExperimentsPage() {
  const [prompt, setPrompt] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [generatedImage, setGeneratedImage] = React.useState<string | null>(null);
  const { toast } = useToast();

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt) return;

    setLoading(true);
    try {
      const result = await generateImageExperiment({ prompt });
      setGeneratedImage(result.imageUrl);
      toast({
        title: "Image Generated",
        description: "Your experimental AI visual is ready.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "There was an error in the neural network.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12 space-y-16">
      <header className="max-w-2xl">
        <h1 className="font-headline font-bold text-5xl mb-6">Experiments<span className="text-primary">.lab</span></h1>
        <p className="text-xl text-muted-foreground">
          An interactive playground for AI integration, engineering concepts, and creative coding.
        </p>
      </header>

      {/* AI Playground Section */}
      <section className="grid lg:grid-cols-2 gap-12 items-start">
        <Card className="bg-card/50 border-border p-8 rounded-3xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] -mr-32 -mt-32" />
          <CardHeader className="p-0 mb-8">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4">
              <Sparkles className="text-primary w-6 h-6" />
            </div>
            <CardTitle className="text-3xl font-headline font-bold">Neural Vision Gen</CardTitle>
            <CardDescription className="text-base">
              Test my Imagen-4 implementation. Describe a concept and watch the AI bring it to life instantly.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0 space-y-6">
            <form onSubmit={handleGenerate} className="flex gap-2">
              <Input
                placeholder="A futuristic cybernetic city..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="rounded-full bg-background/50 border-white/10 h-12"
              />
              <Button type="submit" disabled={loading} className="rounded-full h-12 px-6 glow-primary">
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
              </Button>
            </form>
            
            <div className="relative aspect-square rounded-2xl bg-black/40 border border-white/5 flex items-center justify-center overflow-hidden">
              {generatedImage ? (
                <Image
                  src={generatedImage}
                  alt="Generated AI"
                  fill
                  className="object-cover animate-in fade-in zoom-in duration-700"
                />
              ) : (
                <div className="text-center p-8">
                  <Microscope className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                  <p className="text-sm text-muted-foreground">Enter a prompt to initialize visual generation</p>
                </div>
              )}
              {loading && (
                <div className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center flex-col gap-4">
                  <Loader2 className="w-10 h-10 animate-spin text-primary" />
                  <span className="text-xs font-bold tracking-widest uppercase">Processing Neural Weights</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-8">
          <div className="p-8 rounded-3xl border border-border bg-card/30">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                <Code2 className="text-accent w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold font-headline">The Sandbox Concept</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Every feature on this page is a real-world implementation of complex engineering patterns. 
              The AI generation above uses Genkit flows triggered by React Server Actions, ensuring 
              type-safety and optimized performance.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 rounded-3xl border border-border bg-card/30 text-center">
              <span className="block text-3xl font-bold font-headline mb-2 text-primary">01</span>
              <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground">AI Integration</span>
            </div>
            <div className="p-6 rounded-3xl border border-border bg-card/30 text-center">
              <span className="block text-3xl font-bold font-headline mb-2 text-accent">02</span>
              <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Edge Computing</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
