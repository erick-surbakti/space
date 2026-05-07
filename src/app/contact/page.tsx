
"use client";

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, MessageSquare, Send, Linkedin, Twitter } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ContactPage() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent",
      description: "Thanks for reaching out! I'll get back to you soon.",
    });
  };

  return (
    <div className="py-12 max-w-5xl mx-auto space-y-16">
      <header className="text-center max-w-2xl mx-auto">
        <h1 className="font-headline font-bold text-5xl mb-6">Get in touch</h1>
        <p className="text-xl text-muted-foreground">
          Have a project in mind or just want to chat? I'm always open to interesting conversations.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <Card className="bg-card/30 border-border rounded-3xl p-8">
            <CardContent className="p-0 space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Email me directly</h3>
                  <p className="text-muted-foreground mb-2">For serious inquiries and collaborations.</p>
                  <a href="mailto:hello@ericksurbakti.space" className="text-primary font-bold hover:underline">hello@ericksurbakti.space</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <MessageSquare className="text-accent w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Social platforms</h3>
                  <p className="text-muted-foreground mb-4">Quick chats and staying connected.</p>
                  <div className="flex gap-4">
                    <a href="#" className="flex items-center gap-2 p-3 rounded-xl border border-border hover:bg-white/5 transition-colors">
                      <Linkedin className="w-5 h-5" /> LinkedIn
                    </a>
                    <a href="#" className="flex items-center gap-2 p-3 rounded-xl border border-border hover:bg-white/5 transition-colors">
                      <Twitter className="w-5 h-5" /> Twitter
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-card/50 border-border rounded-3xl p-8">
          <CardContent className="p-0">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Name</label>
                  <Input placeholder="John Doe" className="bg-background/50 border-white/10 rounded-xl" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Email</label>
                  <Input type="email" placeholder="john@example.com" className="bg-background/50 border-white/10 rounded-xl" required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Subject</label>
                <Input placeholder="Project collaboration" className="bg-background/50 border-white/10 rounded-xl" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Message</label>
                <Textarea placeholder="Tell me more about your ideas..." className="min-h-[150px] bg-background/50 border-white/10 rounded-xl" required />
              </div>
              <Button type="submit" className="w-full h-12 rounded-xl glow-primary font-bold text-lg">
                Send Message <Send className="ml-2 w-5 h-5" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
