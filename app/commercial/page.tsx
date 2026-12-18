import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Building2,
  Store,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  Phone,
  MessageSquare,
  ArrowRight,
  Award,
  ChevronRight,
  Briefcase,
  Users,
} from 'lucide-react';
import { contactDetails } from '@/data/navigation';
import { ConsultationForm } from '@/components/forms/ConsultationForm';
import { StructuredAllocationTable } from '@/components/seo/StructuredAllocationTable';
import { DynamicYouTubeSlot } from '@/components/media/DynamicYouTubeSlot';
import { PaymentPlanCalculator } from '@/components/calculators/PaymentPlanCalculator';
import { etihadPaymentPlans } from '@/data/etihad-payment-plans';
import { urbanCityPaymentPlans } from '@/data/urban-city-payment-plans';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Commercial Real Estate Lahore | Commercial Vista & Etihad Town Commercial | MBS Properties',
  description:
    'Premier commercial real estate allocations in Lahore: Commercial Vista (Urban City Lahore), Etihad Town Commercial Boulevard, Bahria Town & DHA Commercial Plazas. Led by Zulnurain Mustafa (Member, Lahore Chamber of Commerce & Industry).',
  keywords: [
    'Commercial Real Estate Lahore',
    'Commercial Vista Urban City Lahore',
    'Commercial Plots Urban City',
    'Etihad Town Commercial Boulevard',
    'Etihad Town Commercial Plazas',
    'Commercial Plots Raiwind Road',
    'Bahria Town Lahore Commercial',
    'DHA Lahore Commercial Plazas',
    'Zulnurain Mustafa Lahore Chamber of Commerce',
    'MBS Properties Commercial Advisory',
  ],
  alternates: {
    canonical: 'https://www.mbsproperties.co/commercial',
  },
  openGraph: {
    title: 'Commercial Real Estate Portfolio | MBS Properties',
    description:
      'Premier commercial plazas, high-street retail boulevards, and off-market corporate assets across Lahore. Direct authorized developer allocations.',
    url: 'https://www.mbsproperties.co/commercial',
    images: [{ url: '/projects/urban-city-vista-gate-4k.jpg', width: 3840, height: 2160, alt: 'Commercial Vista Urban City Lahore Entrance Gate' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Commercial Real Estate Lahore | MBS Properties',
    description:
      'Commercial Vista, Etihad Town Commercial, and Custom Commercial Acquisitions across Lahore led by Zulnurain Mustafa (Member, Lahore Chamber of Commerce).',
    images: ['/projects/urban-city-vista-gate-4k.jpg'],
  },
};

export default function CommercialPage() {
  const commercialSchema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: 'MBS Properties Commercial Real Estate Portfolio',
    description:
      'Curated commercial plazas, high-street plots, and boulevard markets across Lahore including Urban City Commercial Vista and Etihad Town Commercial Boulevard.',
    url: 'https://www.mbsproperties.co/commercial',
    broker: {
      '@type': 'RealEstateAgent',
      name: 'MBS Properties',
      founder: {
        '@type': 'Person',
        name: 'Zulnurain Mustafa',
        jobTitle: 'Founder & CEO (Member, Lahore Chamber of Commerce & Industry)',
      },
    },
  };

  return (
    <div className="bg-ivory dark:bg-navy-950 transition-colors select-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(commercialSchema) }}
      />

      {/* ── Top Header & Hero Banner ── */}
      <section className="pt-28 pb-12 sm:pt-36 sm:pb-16 bg-gradient-to-b from-[#EFECE4] via-[#F4F1EA] to-[#F7F5EF] dark:from-[#06121D] dark:via-[#071522] dark:to-[#0B1F33] text-navy dark:text-ivory border-b border-black/[0.06] dark:border-gold/15 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-navy/60 dark:text-white/50 mb-4">
            <Link href="/" className="hover:text-gold-700 dark:hover:text-gold transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3 h-3 text-gold-600 dark:text-gold/60" />
            <Link href="/projects" className="hover:text-gold-700 dark:hover:text-gold transition-colors">
              Projects
            </Link>
            <ChevronRight className="w-3 h-3 text-gold-600 dark:text-gold/60" />
            <span className="text-navy/80 dark:text-white/80 font-medium">Commercial Portfolio</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-gold/15 border border-gold/40 text-gold-700 dark:text-gold text-xs font-bold uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5" />
                  MBS Commercial Advisory Desk
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-black/5 dark:bg-white/10 text-navy/80 dark:text-white/80 text-xs font-semibold uppercase tracking-wider">
                  <Briefcase className="w-3.5 h-3.5 text-gold" />
                  Member, Lahore Chamber of Commerce (LCCI)
                </span>
                <span className="px-2.5 py-1 rounded bg-gold text-navy-950 text-xs uppercase tracking-wider font-extrabold">
                  High-Yield Assets
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-navy dark:text-ivory font-manrope leading-[1.1]">
                Prime Commercial Real Estate &amp; High-Street Plazas
              </h1>
              <p className="mt-4 text-base sm:text-lg text-neutral-600 dark:text-white/70 font-light leading-relaxed max-w-2xl">
                Direct developer-authorized allocations in high-traffic boulevard markets, 100% LDA-sanctioned plazas, and bespoke off-market commercial acquisitions across Lahore.
              </p>

              {/* Leadership signature badge */}
              <div className="mt-6 pt-5 border-t border-black/10 dark:border-white/10 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center text-gold font-serif font-bold text-sm shrink-0">
                  ZM
                </div>
                <div>
                  <p className="text-xs font-bold text-navy dark:text-ivory">
                    {contactDetails.founderAndCeo}
                    <span className="text-gold font-normal ml-2">— {contactDetails.founderTitle}</span>
                  </p>
                  <p className="text-[11px] text-neutral-500 dark:text-white/50">
                    Member, Lahore Chamber of Commerce &amp; Industry (LCCI) • Member, Pakistan Youth Parliament
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a
                href={`https://wa.me/${contactDetails.whatsappNumber}?text=Hello%20Zulnurain%20Mustafa%20(MBS%20Properties),%20I%20am%20inquiring%20about%20Commercial%20Real%20Estate%20Allocations%20in%20Lahore`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-gold hover:bg-gold-400 text-navy-950 text-xs uppercase tracking-wider font-bold transition-all shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Commercial WhatsApp Desk</span>
              </a>
              <a
                href={`tel:${contactDetails.phonePrimary}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-navy dark:text-ivory text-xs uppercase tracking-wider font-semibold transition-all border border-black/10 dark:border-white/10"
              >
                <Phone className="w-4 h-4 text-gold" />
                <span>{contactDetails.landlineDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Content Container ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">

        {/* ═════════════════════════════════════════════════════════════════ */}
        {/* COMMERCIAL HUB 1: COMMERCIAL VISTA — URBAN CITY LAHORE */}
        {/* ═════════════════════════════════════════════════════════════════ */}
        <section id="commercial-vista" className="scroll-mt-24 bg-white dark:bg-navy-900 rounded-2xl border border-black/10 dark:border-gold/30 shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Visual Column (7 cols) */}
            <div className="lg:col-span-7 relative min-h-[360px] sm:min-h-[460px] lg:min-h-full bg-black/30">
              <Image
                src="/projects/urban-city-vista-gate-4k.jpg"
                alt="Commercial Vista — Urban City Lahore Main Gate & Commercial Plazas"
                fill
                quality={100}
                unoptimized={true}
                className="object-cover object-center"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              
              {/* Image Badges */}
              <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded bg-black/75 backdrop-blur-md text-gold text-xs font-bold uppercase tracking-wider border border-gold/40">
                  URBAN CITY LAHORE
                </span>
                <span className="px-3 py-1 rounded bg-emerald-600/90 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-wider">
                  Booking Open
                </span>
              </div>

              {/* Bottom Overlay Label */}
              <div className="absolute bottom-4 left-4 right-4 z-10">
                <p className="text-white font-manrope font-bold text-lg sm:text-xl drop-shadow-md">
                  Commercial Vista — Main Boulevard Market Hub
                </p>
                <p className="text-white/80 text-xs sm:text-sm font-light drop-shadow">
                  Multi-storey commercial plazas &amp; high-street brand boulevards on GT Road corridor.
                </p>
              </div>
            </div>

            {/* Details Column (5 cols) */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-gold block mb-1">
                  FLAGSHIP COMMERCIAL DISTRICT
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-navy dark:text-ivory font-manrope">
                  Commercial Vista
                </h2>
                <p className="text-xs sm:text-sm text-neutral-500 dark:text-white/60 font-mono mt-0.5">
                  Urban City Lahore • City Venture District
                </p>
                <p className="mt-3 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">
                  Commercial Vista is the central commercial pulse of Urban City Lahore. Strategically aligned along the 150-foot Main Boulevard with direct transit connection to the Sialkot Motorway and GT Road, it offers high-density retail plazas, bank squares, and corporate offices surrounded by thousands of planned residential homes.
                </p>

                {/* Commercial Metrics Grid */}
                <div className="grid grid-cols-2 gap-3 mt-6 p-4 rounded-xl bg-black/[0.03] dark:bg-black/30 border border-black/5 dark:border-white/5">
                  <div>
                    <span className="text-[10px] uppercase text-neutral-500 dark:text-white/50 block font-semibold">Available Units</span>
                    <span className="text-sm sm:text-base font-bold text-gold font-mono">4 &amp; 8 Marla Plazas</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-neutral-500 dark:text-white/50 block font-semibold">Installment Plan</span>
                    <span className="text-sm sm:text-base font-bold text-navy dark:text-white font-mono">3.5 Years Easy</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-neutral-500 dark:text-white/50 block font-semibold">Zoning Approval</span>
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">G + Mezzanine + 4 Floors</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-neutral-500 dark:text-white/50 block font-semibold">Boulevard Width</span>
                    <span className="text-xs font-bold text-navy dark:text-white font-mono">150 Feet Wide Avenue</span>
                  </div>
                </div>

                {/* Commercial Highlights */}
                <div className="mt-5 space-y-2">
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-gold mb-2">
                    Key Commercial Advantages
                  </h4>
                  {[
                    'Commanding frontage on the primary commercial axis of Urban City Lahore',
                    'Direct captive consumer footfall from surrounding master residential sectors',
                    'Dedicated underground electrification, fiber-optic connectivity &amp; wide customer parking',
                    'Direct developer allotment overseen by MBS Properties with computerised receipts',
                  ].map((hl, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-neutral-700 dark:text-neutral-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                      <span className="leading-snug">{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-black/5 dark:border-white/10 flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/${contactDetails.whatsappNumber}?text=Inquiring%20about%20Commercial%20Vista%20Allocation%20in%20Urban%20City%20Lahore`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-gold hover:bg-gold-400 text-navy-950 font-bold text-xs uppercase tracking-wider transition-all shadow-md"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Inquire Commercial Vista</span>
                </a>
                <Link
                  href="/projects/urban-city-lahore"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-navy dark:text-ivory text-xs font-semibold transition-all border border-black/10 dark:border-white/10"
                >
                  <span>View Urban City</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>


        {/* ═════════════════════════════════════════════════════════════════ */}
        {/* COMMERCIAL HUB 2: ETIHAD TOWN COMMERCIAL BOULEVARD */}
        {/* ═════════════════════════════════════════════════════════════════ */}
        <section id="etihad-commercial" className="scroll-mt-24 bg-white dark:bg-navy-900 rounded-2xl border border-black/10 dark:border-gold/30 shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Visual Column (7 cols) */}
            <div className="lg:col-span-7 relative min-h-[360px] sm:min-h-[460px] lg:min-h-full bg-black/30 order-1 lg:order-2">
              <Image
                src="/projects/etihad-town-official-4k.jpg"
                alt="Etihad Town Commercial Boulevard — Main Raiwind Road Lahore"
                fill
                quality={100}
                unoptimized={true}
                className="object-cover object-center"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              
              {/* Image Badges */}
              <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded bg-black/75 backdrop-blur-md text-gold text-xs font-bold uppercase tracking-wider border border-gold/40">
                  ETIHAD TOWN
                </span>
                <span className="px-3 py-1 rounded bg-gold text-navy-950 text-xs font-extrabold uppercase tracking-wider">
                  100% LDA-Approved
                </span>
              </div>

              {/* Bottom Overlay Label */}
              <div className="absolute bottom-4 left-4 right-4 z-10">
                <p className="text-white font-manrope font-bold text-lg sm:text-xl drop-shadow-md">
                  Etihad Town Commercial Boulevard — Main Raiwind Road
                </p>
                <p className="text-white/80 text-xs sm:text-sm font-light drop-shadow">
                  Operational high-street commercial avenues with immediate possession &amp; brand presence.
                </p>
              </div>
            </div>

            {/* Details Column (5 cols) */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 order-2 lg:order-1">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-gold block mb-1">
                  LDA-APPROVED COMMERCIAL CORRIDOR
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-navy dark:text-ivory font-manrope">
                  Etihad Town Commercial
                </h2>
                <p className="text-xs sm:text-sm text-neutral-500 dark:text-white/60 font-mono mt-0.5">
                  Main Raiwind Road • Phase 5 Priority &amp; Phases 1–5
                </p>
                <p className="mt-3 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">
                  Etihad Town Commercial along Main Raiwind Road is one of Lahore&apos;s most lucrative and rapid-growth commercial addresses. With 100% LDA sanction, immediate possession status, and operational international brands, it offers risk-free rental capital appreciation. MBS Properties deals across Phases 1, 2, 3, 4 &amp; 5 with primary priority on Phase 5 commercial allocations.
                </p>

                {/* Commercial Metrics Grid */}
                <div className="grid grid-cols-2 gap-3 mt-6 p-4 rounded-xl bg-black/[0.03] dark:bg-black/30 border border-black/5 dark:border-white/5">
                  <div>
                    <span className="text-[10px] uppercase text-neutral-500 dark:text-white/50 block font-semibold">Available Units</span>
                    <span className="text-sm sm:text-base font-bold text-gold font-mono">4, 5.33 &amp; 8 Marla</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-neutral-500 dark:text-white/50 block font-semibold">Legal Status</span>
                    <span className="text-sm sm:text-base font-bold text-emerald-600 dark:text-emerald-400 font-mono">100% LDA Sanctioned</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-neutral-500 dark:text-white/50 block font-semibold">Possession</span>
                    <span className="text-xs font-bold text-navy dark:text-white">Ready &amp; Early Construction</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-neutral-500 dark:text-white/50 block font-semibold">Ring Road Link</span>
                    <span className="text-xs font-bold text-gold font-mono">2 Mins from Interchange</span>
                  </div>
                </div>

                {/* Commercial Highlights */}
                <div className="mt-5 space-y-2">
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-gold mb-2">
                    Key Commercial Advantages
                  </h4>
                  {[
                    '100% LDA-approved commercial zoning guaranteeing total legal and title safety',
                    'Direct access to Main Raiwind Road, Lahore Ring Road, and Thokar Niaz Baig',
                    'High footfall from Superior University, COMSATS, and elite residential sectors',
                    'High-yield rental potential with existing multinational bank and retail presence',
                  ].map((hl, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-neutral-700 dark:text-neutral-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                      <span className="leading-snug">{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-black/5 dark:border-white/10 flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/${contactDetails.whatsappNumber}?text=Inquiring%20about%20Etihad%20Town%20Commercial%20Plazas%20on%20Main%20Raiwind%20Road`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-gold hover:bg-gold-400 text-navy-950 font-bold text-xs uppercase tracking-wider transition-all shadow-md"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Inquire Etihad Commercial</span>
                </a>
                <Link
                  href="/projects/etihad-town-lahore"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-navy dark:text-ivory text-xs font-semibold transition-all border border-black/10 dark:border-white/10"
                >
                  <span>View Etihad Town</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>


        {/* ═════════════════════════════════════════════════════════════════ */}
        {/* COMMERCIAL COMPARISON MATRIX (STRUCTURED HTML TABLE) */}
        {/* ═════════════════════════════════════════════════════════════════ */}
        <section aria-label="Commercial Real Estate Comparison Table">
          <StructuredAllocationTable
            eyebrow="Lahore Commercial Matrix"
            title="Commercial Real Estate Comparison — Boulevard Plots, Zoning &amp; Payment Terms"
            subtitle="Side-by-side overview of Lahore&apos;s primary commercial corridors advised by Zulnurain Mustafa (LCCI Member) &amp; MBS Commercial Desk."
            columns={['Commercial Corridor', 'Plot / Unit Sizes', 'Zoning & Frontage', 'Payment / Possession', 'Regulatory Standing']}
            whatsappContext="Lahore Commercial Plots & Plazas Comparison"
            rows={[
              {
                label: 'Commercial Vista (Urban City)',
                highlight: true,
                cells: [
                  '4 & 8 Marla Commercial Plazas',
                  '150-Ft Main Boulevard • G + Mezzanine + 4 Floors',
                  '3.5-Year Flexible Installment Plan',
                  'Approved City Venture Commercial',
                ],
              },
              {
                label: 'Etihad Town Commercial',
                highlight: true,
                cells: [
                  '4, 5.33 & 8 Marla Commercial Plots',
                  'Main Raiwind Road • 2 Mins to Ring Road',
                  'Ready Possession & Phase 5 Priority Plans',
                  '100% LDA-Sanctioned Commercial',
                ],
              },
              {
                label: 'ABS Commercial Podiums',
                cells: [
                  'G+5 Mall Shops & Corporate Suites',
                  'Bahria Town Lahore & DHA City Karachi',
                  'Shariah-Compliant Installment & Delivered Units',
                  'Bahria / DHA Approved High-Rise',
                ],
              },
              {
                label: 'Custom Off-Market Mandates',
                cells: [
                  'Full Commercial Plazas & CCA Plots',
                  'DHA Phases 5/6/8, Gulberg, Bahria Town',
                  'Direct Transfer & Institutional Conveyance',
                  'Clean Title & Authority Verified',
                ],
              },
            ]}
          />
        </section>

        <PaymentPlanCalculator
          plans={[...urbanCityPaymentPlans, ...etihadPaymentPlans]}
          categoryFilter="Commercial"
          defaultGroupId="urban-vista-gt-commercial"
          eyebrow="Commercial Portfolio Installment Planner"
          heading="Commercial Plot Calculator & Daily Savings Breakdown"
          subheading="Compare Urban Vista Main GT Road Commercials (4 & 8 Marla), Urban City Commercial (2.66 & 4 Marla), Etihad Town Phase II Commercial, and Sialkot Commercial with live down payment adjustments."
        />

        <DynamicYouTubeSlot
          slotKey="commercial"
          eyebrow="Commercial Portfolio Video"
          heading="Commercial Real Estate & Boulevard Walkthrough"
        />

        {/* ═════════════════════════════════════════════════════════════════ */}
        {/* DEDICATED SECTION: "DEGAR COMMERCIAL LENE KY LIYE CONTACT KREN"  */}
        {/* Off-Market Custom Commercial Sourcing Across Lahore             */}
        {/* ═════════════════════════════════════════════════════════════════ */}
        <section className="relative rounded-2xl bg-gradient-to-br from-[#06121E] via-[#091B2E] to-[#040C15] border border-gold/40 shadow-2xl p-8 sm:p-12 lg:p-16 text-white overflow-hidden">
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0B2540] rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
            {/* Urdu & English Header Badges */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/15 border border-gold/40 text-gold text-xs font-bold uppercase tracking-widest">
              <Store className="w-3.5 h-3.5" />
              <span>دیگر کمرشل پراپرٹیز اور پلازوں کے لیے رابطہ کریں</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ivory font-manrope tracking-tight leading-tight">
              Looking for Other Prime Commercial Properties in Lahore?
            </h2>

            <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed max-w-3xl mx-auto">
              Beyond Urban City Commercial Vista and Etihad Town, MBS Properties maintains an exclusive private acquisition desk for verified commercial plazas, high-street retail plots, and corporate floors across Lahore&apos;s most lucrative commercial sectors. Led by <strong className="text-gold font-medium">Zulnurain Mustafa</strong> (Member, Lahore Chamber of Commerce &amp; Industry), we deliver institutional due diligence, off-market sourcing, and transparent developer allotments.
            </p>

            {/* Target Commercial Zones */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 text-left">
              {[
                { title: 'DHA Lahore Commercials', area: 'Phase 5, 6, 8 Broadway & CCA Plazas' },
                { title: 'Bahria Town Lahore', area: 'Tipu Sultan, Sector C & G-Block Commercial' },
                { title: 'Gulberg Corporate Axis', area: 'Main Boulevard, MM Alam & Corporate Towers' },
                { title: 'Raiwind & Ring Road', area: 'High-Growth Transit & Industrial Belts' },
              ].map((loc, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-black/40 border border-white/10 hover:border-gold/40 transition-colors">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-gold">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span>{loc.title}</span>
                  </div>
                  <p className="text-[11px] text-white/60 mt-1 leading-snug">{loc.area}</p>
                </div>
              ))}
            </div>

            {/* Direct Action Hub */}
            <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`https://wa.me/${contactDetails.whatsappNumber}?text=Hello%20Zulnurain%20Mustafa%20(MBS%20Properties),%20I%20am%20inquiring%20about%20Custom%20Commercial%20Plazas%20and%20Properties%20in%20Lahore`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-gold via-gold-400 to-gold text-navy-950 font-extrabold text-xs uppercase tracking-wider hover:brightness-110 transition-all shadow-xl shadow-gold/20"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Contact Commercial Acquisition Desk</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={`tel:${contactDetails.phonePrimary}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs uppercase tracking-wider font-semibold border border-white/15 transition-all"
              >
                <Phone className="w-4 h-4 text-gold" />
                <span>Call Senior Advisory: {contactDetails.phoneDisplay}</span>
              </a>
            </div>

            {/* Fiduciary Credentials Ribbon */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs text-white/60">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-gold" />
                <span>100% Verified Clean Title &amp; LDA/Authority Compliance</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-gold" />
                <span>Direct Authorized Developer Allotment</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-gold" />
                <span>Confidential Off-Market Mandates for HNIs &amp; Overseas Pakistanis</span>
              </div>
            </div>
          </div>
        </section>


        {/* ═════════════════════════════════════════════════════════════════ */}
        {/* CONSULTATION DESK: EMBEDDED INQUIRY FORM */}
        {/* ═════════════════════════════════════════════════════════════════ */}
        <section className="bg-white dark:bg-navy-900 rounded-2xl border border-black/10 dark:border-white/10 p-6 sm:p-10 shadow-lg">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-gold block mb-1">
              PRIVATE CAPITAL CONSULTATION
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-navy dark:text-ivory font-manrope">
              Submit Your Commercial Investment Mandate
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 font-light">
              Connect directly with Zulnurain Mustafa (Member, Lahore Chamber of Commerce) and our senior acquisition team for custom commercial plazas, boulevard plots, or corporate portfolio allotments.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <ConsultationForm />
          </div>
        </section>

      </div>
    </div>
  );
}
