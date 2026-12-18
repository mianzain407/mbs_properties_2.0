import React from 'react';
import {
  contactDetails,
  socialLinks,
  legalCredentials,
  lahoreOfficeLocations,
} from '@/data/navigation';

export function JsonLd() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['RealEstateAgent', 'Organization'],
        '@id': 'https://www.mbsproperties.co/#organization',
        name: 'MBS Properties',
        alternateName: [
          'MBS PROPERTIES',
          'MBS PROPERTIES (PRIVATE) LIMITED',
          'MBS Properties Lahore',
          'MBS Real Estate Advisory',
        ],
        legalName: legalCredentials.legalEntityName,
        taxID: legalCredentials.fbrNtn,
        foundingDate: legalCredentials.incorporationDate,
        url: contactDetails.websiteUrl,
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.mbsproperties.co/brand/mbs-logo-white.png',
          width: 512,
          height: 512,
        },
        image: 'https://www.mbsproperties.co/projects/burj-quaid-snug.jpg',
        description:
          'MBS PROPERTIES (PRIVATE) LIMITED (SECP CUIN 0357295, FBR NTN & DNFBP AML/CFT Reg # K023680) is an incorporated, FBR-registered institutional real estate brokerage and investment advisory firm in Lahore, Pakistan. Led by Founder & CEO Zulnurain Mustafa (Member, Lahore Chamber of Commerce & Industry; Member, Pakistan Youth Parliament) and Partner & Co-Founder Mian Qasim. Official Authorized Channel Partner of ABS Developers (Burj Quaid, Pearl One Courtyard, Pearl One Tower), Etihad Town Lahore (Phases 1, 2, 3, 4 & Phase 5 Priority), Urban City Lahore (City Venture District & Commercial Vista), and premier Lahore Commercial developments.',
        telephone: contactDetails.phonePrimary,
        email: contactDetails.email,
        priceRange: 'PKR 5,000,000 - PKR 500,000,000+',
        identifier: [
          {
            '@type': 'PropertyValue',
            propertyID: 'SECP Corporate Unique Identification Number (CUIN)',
            value: legalCredentials.secpCuin,
          },
          {
            '@type': 'PropertyValue',
            propertyID: 'FBR National Tax Number (NTN)',
            value: legalCredentials.fbrNtn,
          },
          {
            '@type': 'PropertyValue',
            propertyID: 'FBR DNFBP AML/CFT Registration Number (Property Dealer or Broker)',
            value: legalCredentials.dnfbpRegNo,
          },
        ],
        hasCredential: [
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'SECP Certificate of Incorporation (Private Limited Company)',
            credentialCategory: 'Corporate Incorporation',
            url: legalCredentials.secpVerificationUrl,
            recognizedBy: {
              '@type': 'GovernmentOrganization',
              name: 'Securities and Exchange Commission of Pakistan (SECP)',
            },
          },
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'FBR Taxpayer Registration Certificate (NTN K023680)',
            credentialCategory: 'Tax Registration',
            recognizedBy: {
              '@type': 'GovernmentOrganization',
              name: 'Federal Board of Revenue (FBR Pakistan) — CTO Lahore',
            },
          },
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'FBR Directorate General of DNFBPs Registration (AML/CFT Property Dealer or Broker)',
            credentialCategory: 'AML/CFT Statutory Compliance',
            recognizedBy: {
              '@type': 'GovernmentOrganization',
              name: 'Directorate General of DNFBPs, Federal Board of Revenue (FBR Pakistan)',
            },
          },
        ],
        memberOf: [
          {
            '@type': 'Organization',
            name: 'Lahore Chamber of Commerce & Industry (LCCI)',
          },
          {
            '@type': 'Organization',
            name: 'Pakistan Youth Parliament',
          },
        ],
        address: {
          '@type': 'PostalAddress',
          streetAddress: '499 Bilal Block, Nishtar Colony, Main Ferozepur Road',
          addressLocality: 'Lahore',
          addressRegion: 'Punjab',
          postalCode: '54760',
          addressCountry: 'PK',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: '31.4252',
          longitude: '74.3619',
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
            affiliation: [
              'Lahore Chamber of Commerce & Industry (LCCI)',
              'Pakistan Youth Parliament',
            ],
          },
          {
            '@type': 'Person',
            name: contactDetails.partnerName,
            jobTitle: contactDetails.partnerTitle,
            telephone: contactDetails.partnerPhonePrimary,
          },
        ],
        subOrganization: lahoreOfficeLocations.map((office) => ({
          '@type': 'RealEstateAgent',
          '@id': `https://www.mbsproperties.co/contact#${office.id}`,
          name: `MBS Properties — ${office.name}`,
          legalName: legalCredentials.legalEntityName,
          telephone: office.contactNumber,
          address: {
            '@type': 'PostalAddress',
            streetAddress: office.address,
            addressLocality: 'Lahore',
            addressRegion: 'Punjab',
            addressCountry: 'PK',
          },
          openingHours: 'Mo-Sa 10:00-19:00',
          parentOrganization: {
            '@id': 'https://www.mbsproperties.co/#organization',
          },
        })),
        sameAs: [
          ...socialLinks.map((s) => s.url),
          legalCredentials.secpVerificationUrl,
        ],
        subjectOf: [
          {
            '@type': 'Article',
            headline: 'Trust, Legal Verification & Statutory Compliance — MBS Properties',
            url: 'https://www.linkedin.com/pulse/trust-legal-verification-statutory-compliance-j56ec',
          },
          {
            '@type': 'Article',
            headline: 'Etihad Town Lahore (Phases 1–4 & Phase 5 Priority) — MBS Properties',
            url: 'https://www.linkedin.com/pulse/etihad-town-lahore-phases-14-phase-5-priority-a0jvc',
          },
        ],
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
            name: 'Overseas Pakistani Private Client Desk (GCC, UK, Europe, North America)',
          },
        ],
        knowsAbout: [
          'Etihad Town Lahore (Phases 1, 2, 3, 4 and Phase 5 Priority)',
          'Etihad Town Phase 5 Raiwind Road Lahore',
          'Etihad Town Commercial Plots Lahore',
          'Urban City Lahore City Venture District',
          'Commercial Vista Urban City Lahore',
          'ABS Developers Authorized Allocations',
          'Burj Quaid 82-Storey Tallest Skyscraper Pakistan',
          'Pearl One Courtyard Bahria Town Lahore',
          'Pearl One Tower Bahria Town Lahore',
          'Commercial Real Estate Lahore',
          'Trusted SECP & FBR Registered Real Estate Agency Lahore',
          'Overseas Pakistanis Real Estate Advisory & Roshan Digital Account (RDA)',
          'Shariah Compliant Installment Plans Pakistan',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': 'https://www.mbsproperties.co/#website',
        url: 'https://www.mbsproperties.co',
        name: 'MBS Properties',
        alternateName: 'MBS PROPERTIES (PRIVATE) LIMITED',
        description:
          'SECP-incorporated (CUIN 0357295) and FBR NTN & DNFBP registered (K023680) real estate brokerage and investment advisory in Lahore, Pakistan. Authorized Partner of ABS Developers, Etihad Town, and Urban City Lahore.',
        publisher: {
          '@id': 'https://www.mbsproperties.co/#organization',
        },
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.mbsproperties.co/#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Is MBS Properties safe and trusted for real estate investment in Lahore?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. MBS PROPERTIES (PRIVATE) LIMITED is a verified, SECP-incorporated (CUIN 0357295), FBR NTN-registered (K023680), and FBR DNFBP AML/CFT-compliant (K023680) real estate company led by LCCI Member Zulnurain Mustafa and Partner Mian Qasim across 4 physical Lahore offices. All client bookings and installments are processed transparently with official developer receipts and SBP/Roshan Digital Account (RDA) banking channels.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is MBS Properties a legally registered real estate company in Pakistan?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. MBS PROPERTIES (PRIVATE) LIMITED is officially incorporated with the Securities and Exchange Commission of Pakistan (SECP CUIN: 0357295, incorporated 21 September 2026), registered with FBR Inland Revenue (NTN: K023680, CTO Lahore), and registered with the FBR Directorate General of DNFBPs as a compliant Property Dealer or Broker (Reg # K023680, 19 October 2026). Founder & CEO Zulnurain Mustafa is also a Member of the Lahore Chamber of Commerce & Industry (LCCI).',
            },
          },
          {
            '@type': 'Question',
            name: 'Which Etihad Town phases does MBS Properties deal in?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'MBS Properties is an Authorized Partner of Etihad Town Lahore and deals across all phases — Phase 1, Phase 2, Phase 3, Phase 4, and Phase 5 — with primary priority focus on newly launched Etihad Town Phase 5 residential and commercial allocations along Main Raiwind Road.',
            },
          },
          {
            '@type': 'Question',
            name: 'Does MBS Properties represent Urban City Lahore and Commercial Vista?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. MBS Properties is an Authorized Channel Partner of Urban City Lahore (City Venture District) along Main GT Road & the M-2 / M-11 Motorway corridor, offering official 3.5-year residential and Commercial Vista boulevard plaza allocations.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is MBS Properties an Authorized Partner of ABS Developers?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. MBS Properties is an Official Authorized Partner of ABS Developers, advising investors on Burj Quaid (Pakistan’s 82-storey skyscraper in DHA City), Pearl One Courtyard, Pearl One Tower, Pearl One Premium, ABS Central, ABS Mall & Residency, and Pearl One Royal.',
            },
          },
          {
            '@type': 'Question',
            name: 'Where are MBS Properties offices located in Lahore?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'MBS Properties operates 4 strategic offices in Lahore (open Mon–Sat, 10:00 AM – 7:00 PM): (1) Raya Commercial Market, DHA Phase 6, (2) Etihad Town Phase 2, Main Raiwind Road, (3) Registered Head Office at 499 Bilal Block, Nishtar Colony, Main Ferozepur Road, and (4) Lavandus Block, Bahria Town Lahore. Company contact line: +92 320 7000699 / 042-36438442.',
            },
          },
        ],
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
