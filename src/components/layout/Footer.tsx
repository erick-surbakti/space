
import Link from 'next/link';
import { Github, Twitter, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '@/app/lib/constants';

const socialLinks = [
  { icon: Github, href: SITE_CONFIG.github, label: 'GitHub' },
  { icon: Twitter, href: SITE_CONFIG.twitter, label: 'Twitter' },
  { icon: Linkedin, href: SITE_CONFIG.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${SITE_CONFIG.email}`, label: 'Email' },
];

export function Footer() {
  return (
    <footer className="border-t border-border mt-20 py-12 px-4 bg-background">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-4">
          <Link href="/" className="font-headline font-bold text-2xl tracking-tight">
            Erick<span className="text-primary">Space</span>
          </Link>
          <p className="text-muted-foreground text-center md:text-left max-w-xs">
            Personal engineering ecosystem and digital playground for building the future.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end gap-6">
          <div className="flex gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center transition-all hover:bg-primary hover:text-white hover:border-primary"
                aria-label={link.label}
              >
                <link.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
          <div className="text-sm text-muted-foreground flex gap-4">
            <Link href="/guestbook" className="hover:text-primary">Guestbook</Link>
            <Link href="/resume" className="hover:text-primary">Resume</Link>
            <a href="/sitemap.xml" className="hover:text-primary inline-flex items-center gap-1">
              Sitemap <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-border/50 text-center text-xs text-muted-foreground/60">
        © {new Date().getFullYear()} Erick Surbakti. Built with Next.js, Framer Motion, and curiosity.
      </div>
    </footer>
  );
}
