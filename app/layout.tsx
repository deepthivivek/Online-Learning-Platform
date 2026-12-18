import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Kestrel Academy — Online Learning Platform',
  description:
    'Interactive courses, custom video lessons with live captions and timestamped notes, multi-format quizzes, progress analytics, and printable certificates.',
  openGraph: {
    title: 'Kestrel Academy — Online Learning Platform',
    description:
      'Interactive courses, custom video lessons with live captions and timestamped notes, multi-format quizzes, progress analytics, and printable certificates.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kestrel Academy — Online Learning Platform',
    description:
      'Interactive courses, custom video lessons with live captions and timestamped notes, multi-format quizzes, progress analytics, and printable certificates.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${ibmPlexMono.variable} scroll-smooth motion-reduce:scroll-auto bg-slate-50 text-slate-900 font-sans`}
    >
      <body
        className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased print:bg-white print:m-0 print:p-0"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
