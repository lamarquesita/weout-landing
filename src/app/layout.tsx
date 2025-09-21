import type { Metadata } from "next";
import { Geist, Geist_Mono, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { PerformanceMonitor } from "@/components/analytics/performance-monitor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sourceSerif4 = Source_Serif_4({
  variable: "--font-source-serif-4",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "WeOut: The travel app made for the spontaneous.",
    template: "%s | WeOut"
  },
  description: "Light up the map when you're ready to meet and make real-world connections instantly. No endless planning, just real people looking to explore IRL!",
  keywords: ["social app", "meet people", "adventure", "spontaneous", "real-world connections", "explore", "travel", "friends"],
  authors: [{ name: "Weout Team" }],
  creator: "Weout",
  publisher: "Weout",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://weout.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://weout.app',
    title: 'Weout - Meet your new adventure, Spontaneously',
    description: 'Light up the map when you\'re ready to meet and make real-world connections instantly. No endless planning, just real people looking to explore IRL!',
    siteName: 'Weout',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Weout - Meet your new adventure, Spontaneously',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Weout - Meet your new adventure, Spontaneously',
    description: 'Light up the map when you\'re ready to meet and make real-world connections instantly. No endless planning, just real people looking to explore IRL!',
    images: ['/og-image.jpg'],
    creator: '@weout',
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
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
        <meta name="theme-color" content="#10b981" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${sourceSerif4.variable} antialiased`}
      >
        <PerformanceMonitor />
        {children}
      </body>
    </html>
  );
}
