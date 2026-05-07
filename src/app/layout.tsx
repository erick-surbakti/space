
import type {Metadata} from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BackgroundEffects } from '@/components/shared/BackgroundEffects';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  metadataBase: new URL('https://ericksurbakti.space'),
  title: {
    default: 'Erick Surbakti | Software Engineer & Technical Playground',
    template: '%s | Erick Surbakti',
  },
  description: 'Portfolio of Erick Surbakti, a Software Engineer specializing in scalable digital experiences and technical experiments. Exploring the intersection of engineering and innovation.',
  keywords: ['Software Engineer', 'Full Stack Developer', 'Erick Surbakti', 'Web Development', 'Next.js Portfolio', 'AI Experiments', 'Engineering Playground'],
  openGraph: {
    title: 'Erick Surbakti | Software Engineer & Technical Playground',
    description: 'Personal engineering ecosystem and professional portfolio of Erick Surbakti.',
    url: 'https://ericksurbakti.space',
    siteName: 'ErickSpace',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    title: 'Erick Surbakti | Engineering Playground',
    card: 'summary_large_image',
    creator: '@ericksurbaktii',
  },
  icons: {
    shortcut: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background min-h-screen flex flex-col overflow-x-hidden">
        <BackgroundEffects />
        <Navbar />
        <main className="flex-grow pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
