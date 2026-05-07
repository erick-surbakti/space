
import { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Laptop, Monitor, MousePointer, Keyboard, Terminal, Layout, Layers, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Uses',
  description: 'The gear and software I use to build every day.',
};

const setupItems = [
  {
    category: 'Hardware',
    icon: Monitor,
    items: [
      { name: 'MacBook Pro M2 Max', desc: '14-inch, 64GB RAM' },
      { name: 'LG DualUp Monitor', desc: 'Main display for coding' },
      { name: 'Keychron Q1 Pro', desc: 'Custom mechanical keyboard' },
      { name: 'Logitech MX Master 3S', desc: 'Precise navigation' }
    ]
  },
  {
    category: 'Software',
    icon: Terminal,
    items: [
      { name: 'VS Code', desc: 'Theme: Tokyo Night' },
      { name: 'Warp Terminal', desc: 'Modern AI-powered terminal' },
      { name: 'Arc Browser', desc: 'Primary development browser' },
      { name: 'TablePlus', desc: 'SQL database management' }
    ]
  },
  {
    category: 'Productivity',
    icon: Layout,
    items: [
      { name: 'Notion', desc: 'The second brain' },
      { name: 'Raycast', desc: 'Spotlight on steroids' },
      { name: 'Linear', desc: 'Project management' },
      { name: 'Obsidian', desc: 'Markdown knowledge base' }
    ]
  }
];

export default function UsesPage() {
  return (
    <div className="py-12 space-y-16">
      <header className="max-w-2xl">
        <h1 className="font-headline font-bold text-5xl mb-6">Uses</h1>
        <p className="text-xl text-muted-foreground">
          My primary stack for engineering, designing, and maintaining high-performance ecosystems.
        </p>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {setupItems.map((group) => (
          <Card key={group.category} className="bg-card/30 border-border rounded-3xl overflow-hidden">
            <CardHeader className="flex flex-row items-center gap-4 bg-white/5 py-4 border-b border-border">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <group.icon className="text-primary w-5 h-5" />
              </div>
              <CardTitle className="font-headline font-bold text-xl">{group.category}</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              {group.items.map((item) => (
                <div key={item.name} className="space-y-1">
                  <h3 className="font-bold text-lg">{item.name}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
