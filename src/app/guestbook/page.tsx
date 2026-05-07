
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';

const mockEntries = [
  { name: 'Sarah Chen', message: 'Incredible engineering portfolio! Love the AI integration.', date: '2 days ago' },
  { name: 'Marcus Wright', message: 'The performance on this site is blazing fast. Great job.', date: '1 week ago' },
  { name: 'Elena Rossi', message: 'Inspired by your project nexus. Looking forward to more!', date: '2 weeks ago' }
];

export default function GuestbookPage() {
  const [message, setMessage] = useState('');
  const { toast } = useToast();

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message) return;
    toast({
      title: "Entry Posted",
      description: "Thanks for leaving your mark in my digital space!",
    });
    setMessage('');
  };

  return (
    <div className="py-12 max-w-3xl mx-auto space-y-16">
      <header className="text-center">
        <h1 className="font-headline font-bold text-5xl mb-6">Guestbook</h1>
        <p className="text-xl text-muted-foreground">
          Leave a message, say hello, or just leave your digital footprint.
        </p>
      </header>

      <Card className="bg-card/50 border-border rounded-3xl p-8">
        <CardContent className="p-0">
          <form onSubmit={handlePost} className="space-y-4">
            <Input 
              placeholder="Your message here..." 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="bg-background/50 border-white/10 rounded-xl h-12"
            />
            <div className="flex justify-between items-center">
              <p className="text-xs text-muted-foreground">Please keep it respectful and constructive.</p>
              <Button type="submit" className="rounded-xl glow-primary">Post Entry</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-8">
        {mockEntries.map((entry, i) => (
          <div key={i} className="flex gap-4 items-start p-6 rounded-3xl bg-card/20 border border-border/50">
            <Avatar className="w-12 h-12 border border-primary/20">
              <AvatarFallback className="bg-primary/10 text-primary font-bold">
                {entry.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h4 className="font-bold">{entry.name}</h4>
                <span className="text-xs text-muted-foreground">• {entry.date}</span>
              </div>
              <p className="text-muted-foreground leading-relaxed">{entry.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
