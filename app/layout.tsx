import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import ToasterProvider from '@/components/ToasterProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'StreamHub - Go Live. Get Noticed.',
  description: 'Join thousands of creators streaming their passion. Build your community, share your content, and turn your hobby into something more.',
  keywords: 'streaming, live streaming, content creation, community, streaming platform',
  openGraph: {
    title: 'StreamHub - Go Live. Get Noticed.',
    description: 'Join thousands of creators streaming their passion.',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StreamHub - Go Live. Get Noticed.',
    description: 'Join thousands of creators streaming their passion.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ToasterProvider />
        {children}
      </body>
    </html>
  );
}