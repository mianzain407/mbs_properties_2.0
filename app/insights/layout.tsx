import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Advisory Insights & Real Estate Market Research',
  description:
    'Institutional market intelligence, valuation frameworks, tax guides, and investment research for domestic investors and Overseas Pakistanis by MBS Properties.',
  keywords: [
    'Lahore Real Estate Market Insights',
    'Pakistan Property Investment Analysis',
    'Commercial vs Residential Real Estate Lahore',
    'Overseas Pakistanis Real Estate Tax Guide',
    'ABS Developers Due Diligence',
  ],
  alternates: {
    canonical: 'https://www.mbsproperties.co/insights',
  },
  openGraph: {
    title: 'Advisory Insights & Market Intelligence | MBS Properties',
    description:
      'Rigorous market analysis, property valuation methodologies, and fiduciary investment research by MBS Properties.',
    url: 'https://www.mbsproperties.co/insights',
    images: [
      {
        url: '/hero/weather-sky.jpg',
        width: 1376,
        height: 768,
        alt: 'MBS Properties Advisory Intelligence',
      },
    ],
  },
};

export default function InsightsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
