import type { Metadata } from 'next';
import './globals.css';
import { creator } from '@/data/creator';

const creatorDescription = `Premium link-in-bio page for ${creator.name} with social links, latest YouTube video, featured content, and subscribe call-to-action.`;

export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'),
  title: `${creator.name} | Creator Links`,
  description: creatorDescription,
  openGraph: {
    title: `${creator.name} | Creator Links`,
    description: creatorDescription,
    images: [{ url: '/og-image.svg', width: 1200, height: 630, alt: `${creator.name} OG Image` }]
  },
  twitter: {
    card: 'summary_large_image',
    title: `${creator.name} | Creator Links`,
    description: creatorDescription,
    images: ['/og-image.svg']
  },
  icons: {
    icon: creator.avatar,
    shortcut: creator.avatar,
    apple: creator.avatar
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
