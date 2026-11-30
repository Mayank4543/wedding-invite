import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Great_Vibes, Jost, Tiro_Devanagari_Hindi } from 'next/font/google';
import { wedding } from '../wedding.config';
import './globals.css';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--f-display',
  display: 'swap',
});
const script = Great_Vibes({ subsets: ['latin'], weight: '400', variable: '--f-script', display: 'swap' });
const body = Jost({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--f-body', display: 'swap' });
const hindi = Tiro_Devanagari_Hindi({
  subsets: ['devanagari'],
  weight: '400',
  variable: '--f-hindi',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${wedding.bride} & ${wedding.groom} · Wedding Invitation`,
  description: `You are invited to the wedding of ${wedding.brideFull} and ${wedding.groomFull}.`,
  openGraph: {
    title: `${wedding.bride} weds ${wedding.groom}`,
    description: 'With the blessings of our families, we invite you to celebrate with us.',
    type: 'website',
    images: [wedding.photos.couple || wedding.photos.blessing].filter(Boolean),
  },
  ...(wedding.siteUrl ? { metadataBase: new URL(wedding.siteUrl) } : {}),
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#2a0509',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${script.variable} ${body.variable} ${hindi.variable}`}>
      <body>{children}</body>
    </html>
  );
}
