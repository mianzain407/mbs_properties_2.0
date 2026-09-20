import React from 'react';
import { contactDetails, socialLinks } from '@/data/navigation';

export function JsonLd() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'RealEstateAgent',
        '@id': 'https://www.mbsproperties.co/#organization',
        name: contactDetails.brandName,
        alternateName: ['MBS Properties', 'MBS Properties Official', 'MBS Real Estate Advisory'],
        legalName: 'MBS Properties',
        url: contactDetails.websiteUrl,
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.mbsproperties.co/brand/mbs-logo-white.png',
          width: 512,
          height: 512,
        },
        image: 'https://www.mbsproperties.co/projects/burj-quaid-snug.png',
        description:
          'MBS Properties is an institutional real estate and investment advisory firm in Lahore, Pakistan, led by Founder & CEO Zulnurain Mustafa and Partner & Co-Founder Mian Qasim. Authorized Partner of ABS Developers representing landmark projects including Burj Quaid, Pearl One Courtyard, and Pearl One Tower.',
        telephone: contactDetails.phonePrimary,
        email: contactDetails.email,
        priceRange: 'PKR 5,000,000 - PKR 500,000,000+',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Commercial Hub, Bahria Town',
          addressLocality: 'Lahore',
          addressRegion: 'Punjab',
          postalCode: '53720',
          addressCountry: 'PK',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: '31.3685',
          longitude: '74.1804',
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '10:00',
            closes: '19:00',
          },
        ],
        founder: [
          {
            '@type': 'Person',
            name: contactDetails.founderAndCeo,
            jobTitle: contactDetails.founderTitle,
            telephone: contactDetails.phonePrimary,
          },
          {
            '@type': 'Person',
            name: contactDetails.partnerName,
            jobTitle: contactDetails.partnerTitle,
            telephone: contactDetails.partnerPhonePrimary,
          },
        ],
        sameAs: socialLinks.map((s) => s.url),
        areaServed: [
          {
            '@type': 'City',
            name: 'Lahore',
          },
          {
            '@type': 'City',
            name: 'Karachi',
          },
          {
            '@type': 'Country',
            name: 'Pakistan',
          },
          {
            '@type': 'AdministrativeArea',
            name: 'Overseas Pakistani Private Client Desk (GCC, UK, North America)',
          },
        ],
        knowsAbout: [
          'Burj Quaid DHA City M-9 Axis',
          'Pakistan Tallest Building 82 Storeys',
          'ABS Developers Authorized Allocations',
          'Pearl One Courtyard Bahria Town Lahore',
          'Pearl One Tower Bahria Town Lahore',
          'Overseas Pakistanis Real Estate Advisory',
          'Shariah Compliant Installment Plans',
          'Commercial Suites & Vertical Residential Due Diligence',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': 'https://www.mbsproperties.co/#website',
        url: 'https://www.mbsproperties.co',
        name: 'MBS Properties',
        description:
          'Institutional real estate and investment advisory in Lahore, Pakistan. Authorized Partner of ABS Developers.',
        publisher: {
          '@id': 'https://www.mbsproperties.co/#organization',
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
    />
  );
}
