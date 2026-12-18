import type { Metadata } from 'next';
import { Manrope, DM_Sans } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/footer/Footer';
import { MbsGuidedChatbot } from '@/components/chat/MbsGuidedChatbot';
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
    default: 'MBS PROPERTIES (PVT) LTD | Trusted Real Estate Advisory Lahore | ABS Developers • Etihad Town • Urban City Lahore',
    template: '%s | MBS Properties',
  },
  description:
    'MBS PROPERTIES (PRIVATE) LIMITED (SECP CUIN 0357295, FBR NTN & DNFBP Reg K023680) — Trusted & legally registered real estate brokerage in Lahore, led by Founder & CEO Zulnurain Mustafa (LCCI Member) & Partner Mian Qasim. Authorized Partner of ABS Developers (Burj Quaid, Pearl One), Etihad Town (Phases 1–5, Phase 5 Priority), Urban City Lahore & Commercial Real Estate.',
  keywords: [
    'MBS Properties',
    'MBS Properties Private Limited',
    'MBS Properties Official',
    'mbsproperties.co',
    'Trusted Real Estate Agency Lahore',
    'Best Realtor in Lahore Pakistan',
    'SECP Registered Real Estate Company Lahore',
    'FBR DNFBP Registered Property Broker Lahore',
    'Zulnurain Mustafa',
    'Zulnurain Mustafa Lahore Chamber of Commerce',
    'Mian Qasim',
    'ABS Developers',
    'ABS Developers Authorized Partner',
    'Burj Quaid ABS Developers',
    'Burj Quaid DHA City Karachi',
    'Pearl One Courtyard Bahria Town',
    'Pearl One Tower Bahria Town',
    'Etihad Town Lahore',
    'Etihad Town Phase 5',
    'Etihad Town Phase 1 2 3 4 5',
    'Etihad Town Commercial Plots',
    'Urban City Lahore',
    'Urban City Lahore City Venture',
    'Commercial Vista Urban City Lahore',
    'Commercial Real Estate Lahore',
    'Overseas Pakistanis Property Investment',
    'Shariah Compliant Real Estate Pakistan',
  ],
  authors: [
    { name: 'Zulnurain Mustafa — Founder & CEO, MBS Properties (Member, Lahore Chamber of Commerce; Member, Pakistan Youth Parliament)' },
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
      'Authorized Partner of ABS Developers, Urban City Lahore & Etihad Town. Leading institutional real estate advisory in Lahore, Pakistan, headlined by Burj Quaid (82-Storey Skyscraper), Pearl One Courtyard, Urban City Lahore, and Etihad Town.',
    images: [
      {
        url: '/hero/weather-sky.jpg',
        width: 1376,
        height: 768,
        alt: 'MBS Properties - Authorized Partner of ABS Developers, Urban City Lahore & Etihad Town',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@mbspropertiesco',
    creator: '@mbspropertiesco',
    title: 'MBS PROPERTIES | Real Estate • Investment • Advisory',
    description:
      'Authorized Partner of ABS Developers, Urban City Lahore & Etihad Town. Fiduciary real estate allocations for High-Value Investors and Overseas Pakistanis. Led by Zulnurain Mustafa & Mian Qasim.',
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
              <MbsGuidedChatbot />
            </div>
          </SmoothScroll>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
