
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BackgroundEffects } from '@/components/shared/BackgroundEffects';
import { Toaster } from '@/components/ui/toaster';

export const viewport: Viewport = {
  themeColor: '#7533CC',
  colorScheme: 'dark',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://ericksurbakti.space'),
  title: {
    default: 'Erick Surbakti | Software Engineer & Ecosystem Architect',
    template: '%s | Erick Surbakti',
  },
  description: 'Professional portfolio and engineering playground of Erick Surbakti. Specializing in high-performance digital ecosystems, scalable architectures, and modern web engineering.',
  keywords: ['Software Engineer', 'Systems Architect', 'Erick Surbakti', 'Web Performance', 'Next.js Expert', 'React Developer', 'Engineering Playground'],
  authors: [{ name: 'Erick Surbakti', url: 'https://ericksurbakti.space' }],
  creator: 'Erick Surbakti',
  openGraph: {
    title: 'Erick Surbakti | Software Engineer & Ecosystem Architect',
    description: 'Deep dives into engineering, performance, and building scalable digital systems.',
    url: 'https://ericksurbakti.space',
    siteName: 'ErickSpace',
    images: [
      {
        url: 'https://picsum.photos/seed/erick-og/1200/630',
        width: 1200,
        height: 630,
        alt: 'Erick Surbakti - Software Engineering Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Erick Surbakti | Ecosystem Architect',
    description: 'Building and documenting high-performance web systems.',
    creator: '@ericksurbaktii',
    images: ['https://picsum.photos/seed/erick-og/1200/630'],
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
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Erick Surbakti",
    "url": "https://ericksurbakti.space",
    "jobTitle": "Software Engineer",
    "sameAs": [
      "https://github.com/erick-surbakti",
      "https://linkedin.com/in/erick-malem-ate-surbakti/",
      "https://instagram.com/ericksurbaktii"
    ],
    "description": "Software Engineer focusing on scalable digital ecosystems and modern web performance."
  };

  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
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
