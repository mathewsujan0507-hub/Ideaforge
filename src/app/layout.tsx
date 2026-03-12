import type { Metadata } from 'next';
import { Syne, DM_Sans } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import './globals.css';

// Display font — bold and editorial
const syne = Syne({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700', '800'],
});

// Body font — clean and readable
const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500', '600'],
});

export const metadata: Metadata = {
  title: 'IdeaForge — AI Content Brainstorming',
  description:
    'Generate viral YouTube titles, hooks, and video ideas powered by GPT-4 and real YouTube analytics.',
  keywords: ['YouTube', 'AI', 'content creator', 'viral titles', 'video ideas'],
  openGraph: {
    title: 'IdeaForge — AI Content Brainstorming',
    description: 'Generate viral YouTube content ideas with AI',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="font-body bg-surface text-slate-100 antialiased min-h-screen">
        {/* Background mesh */}
        <div className="fixed inset-0 -z-10 bg-gradient-mesh" aria-hidden="true" />
        <div
          className="fixed inset-0 -z-10 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(14,165,233,0.15), transparent)',
          }}
          aria-hidden="true"
        />

        {children}

        {/* Toast notifications */}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#1e293b',
              color: '#f1f5f9',
              border: '1px solid #334155',
              borderRadius: '10px',
              fontFamily: 'var(--font-body)',
            },
          }}
        />
      </body>
    </html>
  );
}
