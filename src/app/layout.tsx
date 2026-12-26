import type {Metadata, Viewport} from 'next';
import {Fraunces, JetBrains_Mono, Public_Sans} from 'next/font/google';
import type {ReactNode} from 'react';
import {SiteLayout} from '@/components/SiteLayout';
import {ThemeProvider} from '@/lib/theme';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz', 'SOFT'],
  variable: '--font-fraunces',
  display: 'swap',
});

const publicSans = Public_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-public-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const siteUrl = process.env.APP_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Fieldwork — Essays on Engineering, Typography, and Web Craft',
    template: '%s',
  },
  description:
    'Read long-form essays on MDX content systems, web performance, typography, static generation, and structured metadata in Fieldwork.',
  openGraph: {
    type: 'website',
    siteName: 'Fieldwork',
    title: 'Fieldwork — Essays on Engineering, Typography, and Web Craft',
    description:
      'Read long-form essays on MDX content systems, web performance, typography, static generation, and structured metadata in Fieldwork.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fieldwork — Essays on Engineering, Typography, and Web Craft',
    description:
      'Read long-form essays on MDX content systems, web performance, typography, static generation, and structured metadata in Fieldwork.',
  },
};

export const viewport: Viewport = {
  themeColor: [
    {media: '(prefers-color-scheme: light)', color: '#FCFCFB'},
    {media: '(prefers-color-scheme: dark)', color: '#121211'},
  ],
};

export default function RootLayout({children}: {children: ReactNode}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${publicSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('fieldwork-theme')==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="bg-paper text-ink antialiased selection:bg-accent/15 selection:text-ink dark:bg-night dark:text-night-ink dark:selection:bg-night-accent/25 dark:selection:text-white">
        <ThemeProvider>
          <SiteLayout>{children}</SiteLayout>
        </ThemeProvider>
      </body>
    </html>
  );
}
