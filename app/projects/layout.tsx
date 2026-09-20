import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Selected Real Estate Investment Opportunities | Burj Quaid, Pearl One',
  description:
    'Explore institutional-grade real estate opportunities in Lahore & Karachi vetted by MBS Properties. Authorized partner of ABS Developers featuring Burj Quaid (Pakistan\'s 82-Storey Tallest Skyscraper), Pearl One Courtyard, and Pearl One Tower.',
  keywords: [
    'Burj Quaid DHA City',
    'Pearl One Courtyard Bahria Town',
    'Pearl One Tower Lahore',
    'ABS Developers Projects',
    'ABS Developers Payment Plans',
    'Lahore Real Estate Investments',
    'Overseas Pakistanis Property Allocation',
  ],
  alternates: {
    canonical: 'https://www.mbsproperties.co/projects',
  },
  openGraph: {
    title: 'Selected Real Estate Investment Opportunities | MBS Properties',
    description:
      'Explore vetted investment allocations across landmark ABS Developers projects: Burj Quaid (82-Storey Skyscraper), Pearl One Courtyard, and Pearl One Tower.',
    url: 'https://www.mbsproperties.co/projects',
    images: [
      {
        url: '/projects/burj-quaid-snug.png',
        width: 810,
        height: 967,
        alt: 'Burj Quaid & Benchmark ABS Projects - MBS Properties',
      },
    ],
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
