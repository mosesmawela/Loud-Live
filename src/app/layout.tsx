import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { LiveChatWidget } from '@/components/ui/LiveChatWidget';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Loud Live Ent. | Music Submission Platform',
  description: 'South African music services company specializing in music distribution, branding, promotions, and campaign management.',
  keywords: ['music', 'distribution', 'branding', 'promotions', 'south africa', 'artist', 'submission'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <LiveChatWidget />
      </body>
    </html>
  );
}
