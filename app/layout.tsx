import type { Metadata } from 'next';
import { Manrope, DM_Sans } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/footer/Footer';
import { JsonLd } from '@/components/seo/JsonLd';
import { Analytics } from '@vercel/analytics/next';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
  weight: ['400', '500', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.mbsproperties.co'),
  title: {
    default: 'MBS PROPERTIES | Real Estate • Investment • Advisory | ABS Developers Authorized Partner',
    template: '%s | MBS Properties',
  },
  description:
    'MBS Properties is an institutional real estate and investment advisory firm in Lahore, Pakistan, led by Founder & CEO Zulnurain Mustafa (+92 310 7193796) and Partner & Co-Founder Mian Qasim (+92 320 4802271). Authorized Partner of ABS Developers representing Burj Quaid (Pakistan\'s 82-Storey Tallest Skyscraper), Pearl One Courtyard, and Pearl One Tower.',
  keywords: [
    'MBS Properties',
    'MBS Properties Official',
    'mbsproperties.co',
    'Zulnurain Mustafa',
    'Mian Qasim',
    'ABS Developers Authorized Partner',
    'Burj Quaid',
    'Burj Quaid ABS Developers',
    'Burj Quaid DHA City Karachi',
    'Pakistan Tallest Building 82 Storeys',
    'Pearl One Courtyard',
    'Pearl One Tower',
    'Bahria Town Lahore Real Estate',
    'Overseas Pakistanis Property Investment',
    'Lahore Real Estate Advisory',
    'Shariah Compliant Real Estate Pakistan',
    'Commercial Suites Bahria Town Lahore',
    'Luxury Apartments Lahore Investment',
    'MBS Real Estate Lahore',
  ],
  authors: [
    { name: 'Zulnurain Mustafa — Founder & CEO, MBS Properties' },
    { name: 'Mian Qasim — Partner & Co-Founder, MBS Properties' },
  ],
  creator: 'MBS Properties',
  publisher: 'MBS Properties',
  alternates: {
    canonical: 'https://www.mbsproperties.co',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.mbsproperties.co',
    siteName: 'MBS Properties',
    title: 'MBS PROPERTIES | Real Estate • Investment • Advisory',
    description:
      'Authorized Partner of ABS Developers. Leading institutional real estate advisory in Lahore, Pakistan, headlined by Burj Quaid (82-Storey Skyscraper), Pearl One Courtyard, and Pearl One Tower.',
    images: [
      {
        url: '/hero/weather-sky.jpg',
        width: 1376,
        height: 768,
        alt: 'MBS Properties & Burj Quaid - Pakistan\'s Tallest Skyscraper',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MBS PROPERTIES | Real Estate • Investment • Advisory',
    description:
      'Authorized Partner of ABS Developers. Fiduciary real estate allocations for High-Value Investors and Overseas Pakistanis. Led by Zulnurain Mustafa & Mian Qasim.',
    images: ['/hero/weather-sky.jpg'],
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
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${manrope.variable} ${dmSans.variable}`}>
      <head>
        <JsonLd />
      </head>
      <body className="font-manrope antialiased bg-ivory dark:bg-navy-950 text-navy dark:text-ivory selection:bg-gold/30 selection:text-navy">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <SmoothScroll>
            <div className="flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-grow">{children}</main>
              <Footer />
            </div>
          </SmoothScroll>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
