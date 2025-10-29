import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Crypto Queens Puzzle - Competitive 8-Queens Game',
  description: 'Play the ultimate competitive 8-queens puzzle game with Farcaster integration, real-time multiplayer, and crypto rewards on BASE network.',
  keywords: '8-queens puzzle, crypto game, blockchain, Farcaster, competitive gaming, BASE network',
  authors: [{ name: 'Crypto Queens Team' }],
  creator: 'Crypto Queens',
  publisher: 'Crypto Queens',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://crypto-queens.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Crypto Queens Puzzle - Competitive 8-Queens Game',
    description: 'Play the ultimate competitive 8-queens puzzle game with Farcaster integration, real-time multiplayer, and crypto rewards on BASE network.',
    url: 'https://crypto-queens.vercel.app',
    siteName: 'Crypto Queens',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Crypto Queens Puzzle Game',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Crypto Queens Puzzle - Competitive 8-Queens Game',
    description: 'Play the ultimate competitive 8-queens puzzle game with Farcaster integration, real-time multiplayer, and crypto rewards on BASE network.',
    images: ['/og-image.png'],
    creator: '@cryptoqueens',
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
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0a0a1f" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body className={`${inter.className} bg-dark-900 text-white antialiased`}>
        <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
          {children}
        </div>
      </body>
    </html>
  );
}
