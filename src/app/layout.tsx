import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { ScrollProvider } from '@/lib/scroll';
import { PROFILE } from '@/lib/data';
import { RevealInit } from '@/components/ui/RevealInit';

const interTight = localFont({
  src: [
    {
      path: '../fonts/inter-tight.woff2',
      style: 'normal',
    },
    {
      path: '../fonts/inter-tight-italic.woff2',
      style: 'italic',
    },
  ],
  variable: '--font-inter-tight',
  display: 'swap',
});

const instrumentSerif = localFont({
  src: [
    {
      path: '../fonts/instrument-serif-regular.woff2',
      style: 'normal',
      weight: '400',
    },
    {
      path: '../fonts/instrument-serif-italic.woff2',
      style: 'italic',
      weight: '400',
    },
  ],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: [
    {
      path: '../fonts/jetbrains-mono.woff2',
      style: 'normal',
    },
    {
      path: '../fonts/jetbrains-mono-italic.woff2',
      style: 'italic',
    },
  ],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#f4f2ee',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://meetsarvaiya.dev'),
  title: `${PROFILE.name} — ${PROFILE.role}`,
  description: PROFILE.resumeSummary,
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  openGraph: {
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.shortBio,
    type: 'website',
    images: [
      {
        url: '/og.jpg',
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} Portfolio`,
      },
    ],
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body
        className="antialiased selection:bg-[#0d0d0d] selection:text-[#f4f2ee]"
        suppressHydrationWarning
      >
        <ScrollProvider>
          <RevealInit />
          {children}
        </ScrollProvider>
      </body>
    </html>
  );
}
