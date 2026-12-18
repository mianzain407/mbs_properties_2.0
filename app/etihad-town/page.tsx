import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { EtihadTownEditorialFront } from '@/components/project/EtihadTownEditorialFront';
import { StructuredAllocationTable } from '@/components/seo/StructuredAllocationTable';
import { DynamicYouTubeSlot } from '@/components/media/DynamicYouTubeSlot';
import { DynamicStatusTracker } from '@/components/status/DynamicStatusTracker';
import { PaymentPlanCalculator } from '@/components/calculators/PaymentPlanCalculator';
import { etihadPaymentPlans } from '@/data/etihad-payment-plans';
import { contactDetails, legalCredentials } from '@/data/navigation';

export const dynamic = 'force-dynamic';
import {
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Building2,
  Phone,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Etihad Town Lahore | Phase 5 Priority & Phases 1, 2, 3, 4 | Authorized Partner MBS Properties',
  description:
    'Authorized Partner of Etihad Town Lahore — MBS PROPERTIES (PRIVATE) LIMITED (SECP CUIN 0357295, FBR NTN K023680). Direct allocations across Etihad Town Phases 1, 2, 3, 4 & Phase 5 Priority on Main Raiwind Road.',
  keywords: [
    'Etihad Town Lahore',
    'Etihad Town Phase 5',
    'Etihad Town Phase 1 2 3 4 5',
    'Etihad Town Authorized Dealer',
    'Etihad Town Commercial Plots',
    'Etihad Town Main Raiwind Road',
    'Etihad Town Payment Plan',
    'MBS Properties Etihad Town',
  ],
  alternates: {
    canonical: 'https://www.mbsproperties.co/etihad-town',
  },
  openGraph: {
    title: 'Etihad Town Lahore (Phases 1–5 & Phase 5 Priority) | MBS Properties',
    description:
      '100% LDA-approved gated living and commercial boulevard plots across Etihad Town Phases 1, 2, 3, 4 & Phase 5 via SECP & FBR registered Authorized Partner MBS Properties.',
    url: 'https://www.mbsproperties.co/etihad-town',
    images: [{ url: '/projects/etihad-town-official-4k.jpg', width: 1200, height: 675, alt: 'Etihad Town Lahore Grand Entrance' }],
  },
};

const etihadFaqs = [
  {
    q: 'Which phases of Etihad Town Lahore does MBS Properties deal in?',
    a: 'MBS Properties is an Authorized Partner of Etihad Town Lahore covering all phases — Phase 1, Phase 2, Phase 3, Phase 4, and Phase 5 — with primary priority allocations in newly launched Etihad Town Phase 5.',
  },
  {
    q: 'Is Etihad Town Lahore LDA-approved?',
    a: 'Yes. Etihad Town is a 100% LDA-approved residential and commercial master community along Main Raiwind Road, offering clear title conveyance, underground utilities, and rapid possession.',
  },
  {
    q: 'What commercial plot sizes are available in Etihad Town Commercial?',
    a: 'Etihad Town Commercial along Main Raiwind Road offers prime commercial allotments including 4 Marla, 5.33 Marla, and 8 Marla commercial units with strong rental and capital growth.',
  },
  {
    q: 'Where can I meet MBS Properties for an Etihad Town site visit?',
    a: 'You can visit our dedicated Etihad Town Phase 2 Office (Main Raiwind Road Corridor) or any of our 4 Lahore offices (DHA Raya Phase 6, 499 Bilal Block Nishtar Colony, or Lavandus Block Bahria Town) Mon–Sat, 10:00 AM – 7:00 PM, or call +92 320 7000699.',
  },
];

export default function EtihadTownHubPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        mainEntity: etihadFaqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.mbsproperties.co' },
          { '@type': 'ListItem', position: 2, name: 'Etihad Town Lahore', item: 'https://www.mbsproperties.co/etihad-town' },
        ],
      },
    ],
  };

  const phases = [
    {
      phase: 'Phase 5 — Primary Priority',
      badge: 'Top Priority Allocation',
      highlight: true,
      desc: 'Newly launched flagship expansion offering direct developer booking schedules, prime Main Raiwind Road accessibility, and maximum early-cycle capital appreciation.',
    },
    {
      phase: 'Phase 1 & Phase 2',
      badge: 'Delivered & Possession Ready',
      highlight: false,
      desc: 'Established, inhabited LDA-approved gated communities with thriving commercial boulevards, multinational retail brands, underground electricity, and immediate construction readiness.',
    },
    {
      phase: 'Phase 3 & Phase 4',
      badge: 'Active Allocations & Resale',
      highlight: false,
      desc: 'High-demand residential and commercial blocks connecting seamlessly to Lahore Ring Road SL-3 Interchange and major educational corridors.',
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <EtihadTownEditorialFront showBreadcrumb={true} />

      {/* Phases Breakdown */}
      <section className="py-16 sm:py-20 bg-ivory dark:bg-[#071522] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-gold block mb-2">
              Complete Coverage
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-navy dark:text-ivory font-manrope">
              Etihad Town Phases 1, 2, 3, 4 &amp; 5
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {phases.map((item) => (
              <div
                key={item.phase}
                className={`p-7 rounded-2xl border shadow-sm flex flex-col justify-between ${
                  item.highlight
                    ? 'bg-[#0B1F33] text-white border-gold/60 shadow-xl'
                    : 'bg-white dark:bg-[#0B1F33]/80 text-navy dark:text-ivory border-black/10 dark:border-white/10'
                }`}
              >
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gold/20 text-gold border border-gold/40 mb-3">
                    {item.badge}
                  </span>
                  <h3 className="text-xl font-extrabold font-manrope mb-2">{item.phase}</h3>
                  <p className={`text-xs leading-relaxed ${item.highlight ? 'text-white/80' : 'text-neutral-600 dark:text-white/70'}`}>
                    {item.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-xs">
                  <span className="text-gold font-semibold flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" />
                    Residential &amp; Commercial
                  </span>
                  <Link href="/commercial" className="font-bold hover:text-gold transition-colors">
                    Commercial Specs →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Semantic HTML Plot & Phase Allocation Table for SEO & AI Answers */}
          <div className="mt-12">
            <StructuredAllocationTable
              eyebrow="Phases 1–5 Matrix"
              title="Etihad Town Lahore — Phase &amp; Commercial Allocation Schedule"
              subtitle="Complete authorized coverage across Etihad Town Phases 1, 2, 3, 4 &amp; 5 on Main Raiwind Road, with primary priority on Phase 5 bookings."
              columns={['Phase / Enclave', 'Category & Sizes', 'Legal & Delivery Status', 'Payment Structure', 'Advisory Channel']}
              whatsappContext="Etihad Town Phase 5 & Phases 1-4 Payment Plan"
              rows={[
                {
                  label: 'Phase 5',
                  highlight: true,
                  cells: [
                    'Residential & Commercial Allocations',
                    'Newly Launched • 100% LDA Corridor',
                    'Developer Installment Schedule',
                    'Priority Booking via MBS Properties',
                  ],
                },
                {
                  label: 'Phase 1 & Phase 2',
                  cells: [
                    'Residential Plots & Operational Homes',
                    '100% LDA-Approved • Delivered Possession',
                    'Verified Secondary & Transfer Conveyance',
                    'MBS Etihad Town Phase 2 On-Site Office',
                  ],
                },
                {
                  label: 'Phase 3 & Phase 4',
                  cells: [
                    'Residential & Commercial Blocks',
                    'Active Development • Ring Road SL-3 Link',
                    'Installment & Verified File Transfers',
                    'Direct Developer Allotment Desk',
                  ],
                },
                {
                  label: 'Commercial Boulevard',
                  cells: [
                    '4, 5.33 & 8 Marla Commercial Plots',
                    '100% LDA Sanctioned • Main Raiwind Road',
                    'Ready & Early-Construction Plans',
                    'Commercial Advisory • +92 320 7000699',
                  ],
                },
              ]}
            />
          </div>

          <PaymentPlanCalculator
            plans={etihadPaymentPlans}
            defaultGroupId="phase-4"
            eyebrow="Etihad Town Interactive Installment Planner"
            heading="Calculate Your Monthly Installment & Daily Savings Target"
            subheading="Explore real-time payment breakdowns across Phase I Overseas, Phase I, Phase II (Residential & Commercial), Phase III, Premier Enclave, Phase IV, and Etihad Town Sialkot — with instant daily savings calculations."
            className="mt-12"
          />

          <DynamicStatusTracker
            groupKey="etihad-town"
            eyebrow="Etihad Town Phase Status Tracker"
            heading="Phase 1 to Phase 5 Live Status"
            subtitle="Real-time development, possession, and booking availability across all Etihad Town phases."
            className="mt-10"
          />

          {/* Registered Verification Strip */}
          <div className="mt-10 p-6 rounded-2xl bg-white dark:bg-[#0B1F33] border border-gold/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-gold shrink-0 mt-0.5" />
              <div className="text-xs">
                <p className="font-bold text-navy dark:text-ivory">
                  Transact Safely with {legalCredentials.legalEntityName}
                </p>
                <p className="text-neutral-600 dark:text-white/70 mt-0.5">
                  SECP CUIN: {legalCredentials.secpCuin} • FBR NTN &amp; DNFBP Reg # {legalCredentials.fbrNtn} • On-ground Etihad Town Phase 2 Advisory Office
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/credentials"
                className="px-4 py-2 rounded-lg bg-gold/15 border border-gold/40 text-gold-700 dark:text-gold text-xs font-bold hover:bg-gold hover:text-navy-950 transition-colors"
              >
                Verify Registration →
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
            slotKey="etihad-town"
            eyebrow="Etihad Town Official Video"
            heading="Etihad Town On-Ground Walkthrough & Booking Guide"
            className="mt-12"
          />
        </div>
      </section>

      {/* FAQ Section for Google & AI Search */}
      <section className="py-16 bg-neutral-50 dark:bg-[#060F1A] border-t border-black/5 dark:border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy dark:text-ivory font-manrope mb-8 text-center">
            Frequently Asked Questions — Etihad Town Lahore
          </h2>
          <div className="space-y-4">
            {etihadFaqs.map((faq) => (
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

          <DynamicStatusTracker
            groupKey="etihad-town"
            eyebrow="Etihad Town Phase Status Tracker"
            heading="Phase 1 to Phase 5 Live Status"
            subtitle="Real-time development, possession, and booking availability across all Etihad Town phases."
            className="mt-10"
          />
          <div className="mt-8 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-xs font-bold text-gold hover:underline uppercase tracking-wider"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>View Etihad Town Phase 2 &amp; All 4 Lahore Offices on Map</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
