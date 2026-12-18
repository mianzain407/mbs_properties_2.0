import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { UrbanCityEditorialFront } from '@/components/project/UrbanCityEditorialFront';
import { UrbanCityDistrictsExplorer } from '@/components/project/UrbanCityDistrictsExplorer';
import { StructuredAllocationTable } from '@/components/seo/StructuredAllocationTable';
import { DynamicYouTubeSlot } from '@/components/media/DynamicYouTubeSlot';
import { DynamicStatusTracker } from '@/components/status/DynamicStatusTracker';
import { PaymentPlanCalculator } from '@/components/calculators/PaymentPlanCalculator';
import { urbanCityPaymentPlans } from '@/data/urban-city-payment-plans';
import { contactDetails, legalCredentials } from '@/data/navigation';

export const dynamic = 'force-dynamic';
import {
  ShieldCheck,
  CheckCircle2,
  Phone,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Urban City Lahore | City Venture & Commercial Vista | Authorized Partner MBS Properties',
  description:
    'Authorized Channel Partner of Urban City Lahore — MBS PROPERTIES (PRIVATE) LIMITED (SECP CUIN 0357295, FBR NTN K023680). Direct residential & Commercial Vista allocations along Main GT Road & M-2/M-11 Motorway.',
  keywords: [
    'Urban City Lahore',
    'Urban City Lahore City Venture District',
    'Commercial Vista Urban City Lahore',
    'Urban City Lahore Payment Plan',
    'Urban City GT Road Booking',
    'Urban City Authorized Dealer Lahore',
    'MBS Properties Urban City',
  ],
  alternates: {
    canonical: 'https://www.mbsproperties.co/urban-city-lahore',
  },
  openGraph: {
    title: 'Urban City Lahore & Commercial Vista | MBS Properties',
    description:
      'Master-planned smart city along Main GT Road & M-2 / M-11 Motorway corridor with 3.5-year installment plans via SECP & FBR registered Authorized Partner MBS Properties.',
    url: 'https://www.mbsproperties.co/urban-city-lahore',
    images: [{ url: '/projects/urban-city-vista-gate-4k.jpg', width: 3840, height: 2160, alt: 'Urban City Lahore & Commercial Vista Grand Entrance' }],
  },
};

const urbanFaqs = [
  {
    q: 'Is MBS Properties an Authorized Partner of Urban City Lahore?',
    a: 'Yes. MBS PROPERTIES (PRIVATE) LIMITED (SECP Reg # 0357295, FBR NTN & DNFBP # K023680) is an Official Authorized Channel Partner of Urban City Lahore, providing direct computerized allotments under official developer pricing.',
  },
  {
    q: 'Where is Urban City Lahore located?',
    a: 'Urban City Lahore sits along Main GT Road with direct rapid connectivity to the Lahore-Sialkot Motorway (M-11), Islamabad Motorway (M-2), and Lahore Ring Road corridor.',
  },
  {
    q: 'What is Commercial Vista in Urban City Lahore?',
    a: 'Commercial Vista is the flagship commercial boulevard of Urban City Lahore within City Venture District, featuring 150-foot boulevard commercial plazas, bank squares, and high-visibility retail spaces.',
  },
  {
    q: 'What installment tenure does Urban City Lahore offer?',
    a: 'Urban City Lahore integrates flexible 3.5-year payment plans tailored for both resident Pakistani families and Overseas Pakistani capital allocations.',
  },
];

export default function UrbanCityHubPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        mainEntity: urbanFaqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.mbsproperties.co' },
          { '@type': 'ListItem', position: 2, name: 'Urban City Lahore', item: 'https://www.mbsproperties.co/urban-city-lahore' },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <UrbanCityEditorialFront showBreadcrumb={true} />

      <section className="py-12 sm:py-16 bg-[#060F1A] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <UrbanCityDistrictsExplorer />

          <StructuredAllocationTable
            darkSurface={true}
            eyebrow="Districts & Payment Matrix"
            title="Urban City Lahore — Enclave Sizes &amp; 3.5-Year Plan Breakdown"
            subtitle="Structured comparison across City Venture District, Commercial Vista, City Oasis, City Fest, and City Tech along Main GT Road &amp; M-2 / M-11 corridor."
            columns={['District / Enclave', 'Unit Types & Plot Sizes', 'Corridor & Zoning', 'Payment Duration', 'Booking Mode']}
            whatsappContext="Urban City Lahore 3.5-Year Payment Plan"
            rows={[
              {
                label: 'City Venture District',
                highlight: true,
                cells: [
                  '3, 5, 10 Marla & 1 Kanal Residential Plots + Villas',
                  'Main GT Road & M-2 / M-11 Gateway',
                  '3.5-Year Flexible Installment Plan',
                  'Authorized Direct Allotment',
                ],
              },
              {
                label: 'Commercial Vista',
                highlight: true,
                cells: [
                  '4 & 8 Marla Boulevard Commercial Plazas',
                  '150-Ft Boulevard • G + Mezzanine + 4 Floors',
                  '3.5-Year Structured Installments',
                  'Direct Computerized Receipts',
                ],
              },
              {
                label: 'City Oasis',
                cells: [
                  'Waterfront Apartments & Lagoon Villas',
                  'Resort Lagoon Master Enclave',
                  '3.5-Year Flexible Plan',
                  'MBS Authorized Booking Desk',
                ],
              },
              {
                label: 'City Fest',
                cells: [
                  'High-Street Retail, Dining & Plazas',
                  '150-Ft Illuminated Commercial Avenue',
                  'Developer Installment Schedule',
                  'Commercial Advisory Allocation',
                ],
              },
              {
                label: 'City Tech',
                cells: [
                  'Corporate High-Rise & Smart Tech Offices',
                  'Automated Smart-Grid Enterprise Hub',
                  'Structured Commercial Schedule',
                  'Institutional Client Desk',
                ],
              },
            ]}
          />

          <PaymentPlanCalculator
            plans={urbanCityPaymentPlans}
            defaultGroupId="uc-residential"
            eyebrow="Urban City Lahore & Commercial Vista Planner"
            heading="Calculate Monthly Installment & Daily Savings Target"
            subheading="Explore Residential (3, 5, 10 Marla), Commercial (2.66 & 4 Marla), Golf View Residency (1 Kanal), and Urban Vista Main GT Road Commercials (4 & 8 Marla) with live down payment flexibility and daily saving breakdown."
          />

          <DynamicStatusTracker
            groupKey="urban-city"
            darkSurface={true}
            eyebrow="Urban City Lahore District Status"
            heading="All 4 Districts / Blocks — Live Status"
            subtitle="Live balloting, development, and booking status across City Venture, City Oasis, City Fest, and City Tech."
          />
        </div>
      </section>

      {/* Verification Bar */}
      <section className="py-12 bg-ivory dark:bg-[#071522] border-b border-black/5 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#0B1F33] border border-gold/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-gold shrink-0 mt-0.5" />
              <div className="text-xs">
                <p className="font-bold text-navy dark:text-ivory">
                  Verified Channel Partner: {legalCredentials.legalEntityName}
                </p>
                <p className="text-neutral-600 dark:text-white/70 mt-0.5">
                  SECP CUIN: {legalCredentials.secpCuin} • FBR NTN &amp; DNFBP Reg # {legalCredentials.fbrNtn} • Direct Developer Receipts
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/credentials"
                className="px-4 py-2 rounded-lg bg-gold/15 border border-gold/40 text-gold-700 dark:text-gold text-xs font-bold hover:bg-gold hover:text-navy-950 transition-colors"
              >
                Verify Legal Status →
              </Link>
              <a
                href={`tel:${contactDetails.companyMobile}`}
                className="px-4 py-2 rounded-lg bg-[#0B1F33] dark:bg-white/10 text-white text-xs font-semibold flex items-center gap-1.5 border border-white/15"
              >
                <Phone className="w-3.5 h-3.5 text-gold" />
                <span>{contactDetails.companyMobileDisplay}</span>
              </a>
            </div>
          </div>

          <DynamicYouTubeSlot
            slotKey="urban-city"
            eyebrow="Urban City Official Video"
            heading="Urban City Lahore GT Road & Motorway Corridor Video"
            className="mt-10"
          />
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-neutral-50 dark:bg-[#060F1A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy dark:text-ivory font-manrope mb-8 text-center">
            Frequently Asked Questions — Urban City Lahore
          </h2>
          <div className="space-y-4">
            {urbanFaqs.map((faq) => (
              <div
                key={faq.q}
                className="p-5 rounded-xl bg-white dark:bg-[#0B1F33] border border-black/8 dark:border-white/10"
              >
                <h3 className="text-sm font-bold text-navy dark:text-gold flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>{faq.q}</span>
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-neutral-600 dark:text-white/75 leading-relaxed pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
