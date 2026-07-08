import './globals.css';
import type { Metadata } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'KPR Apex | Building Intelligent Digital Experiences',
  description: 'KPR Apex is a premium digital agency delivering intelligent digital experiences. We specialize in custom UI/UX design, full-stack web development, AI integration, and digital strategy.',
  keywords: ['digital agency', 'web development', 'product design', 'artificial intelligence', 'UI/UX', 'software engineering', 'startup products', 'KPR Apex'],
  authors: [{ name: 'KPR Apex' }],
  openGraph: {
    title: 'KPR Apex | Building Intelligent Digital Experiences',
    description: 'Startups, creators, and businesses transform their ideas into modern digital solutions with KPR Apex. Professional UI/UX, AI, and development.',
    type: 'website',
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      style={{ colorScheme: 'dark' }}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('theme') === 'light' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: light)').matches)) {
                  document.documentElement.classList.add('light');
                  document.documentElement.style.colorScheme = 'light';
                } else {
                  document.documentElement.classList.remove('light');
                  document.documentElement.style.colorScheme = 'dark';
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="bg-bg-primary text-text-primary antialiased font-sans transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
