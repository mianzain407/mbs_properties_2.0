'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Building2,
  Clock,
  ShieldCheck,
  TrendingUp,
  MessageSquare,
  ArrowRight,
  ChevronRight,
  Award,
  MapPin,
} from 'lucide-react';
import { contactDetails, legalCredentials } from '@/data/navigation';

interface UrbanCityEditorialFrontProps {
  showBreadcrumb?: boolean;
}

export function UrbanCityEditorialFront({ showBreadcrumb = true }: UrbanCityEditorialFrontProps) {
  const pillars = [
    {
      number: '01',
      icon: Building2,
      title: '4 Integrated Districts',
      desc: 'City Oasis waterfront lagoons, City Tech corporate skyline, City Fest promenade & City Venture residential blocks.',
    },
    {
      number: '02',
      icon: Clock,
      title: '3.5-Year Flexible Plans',
      desc: 'Transparent, milestone-linked installment architecture built for domestic families and Overseas Pakistanis.',
    },
    {
      number: '03',
      icon: ShieldCheck,
      title: 'Smart City Infrastructure',
      desc: '150–200 ft carpeted boulevards, underground electrification, automated grid systems & 24/7 gated security.',
    },
    {
      number: '04',
      icon: TrendingUp,
      title: 'Commercial Vista Boulevard',
      desc: 'Flagship high-street retail plazas, bank squares & corporate suites positioned directly on the GT Road axis.',
    },
  ];

  const stats = [
    { label: 'Master Scale', value: 'Multi-Thousand Acres' },
    { label: 'Payment Schedule', value: '3.5-Year Flexible Plan' },
    { label: 'Commercial Core', value: 'Commercial Vista Hub' },
    { label: 'Transit Corridor', value: 'GT Road • M-2 & M-11' },
  ];

  return (
    <div className="w-full">
      {/* ════════════════════════════════════════════════════════════════ */}
      {/* 1. ARCHITECTURAL SPLIT HERO (Framed 4K Gate — Zero Pixel Stretch) */}
      {/* ════════════════════════════════════════════════════════════════ */}
      <section className="relative w-full pt-24 pb-12 sm:pt-32 sm:pb-16 bg-gradient-to-b from-[#050C17] via-[#071526] to-[#081A2E] text-white border-b border-gold/25 overflow-hidden">
        {/* Subtle Architectural Dot Grid */}
        <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#C8A45D_1px,transparent_1px)] [background-size:28px_28px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {showBreadcrumb && (
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-white/60 mb-6">
              <Link href="/" className="hover:text-gold transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3 h-3 text-gold/70" />
              <Link href="/projects" className="hover:text-gold transition-colors">
                Projects
              </Link>
              <ChevronRight className="w-3 h-3 text-gold/70" />
              <span className="text-gold font-medium">Urban City Lahore &amp; Commercial Vista</span>
            </nav>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy Column (5 cols) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1 rounded-full bg-gold/15 border border-gold/45 text-gold text-[9.5px] sm:text-[11px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.2em] whitespace-nowrap max-w-full overflow-hidden">
                <Award className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Authorized Partner • GT Road &amp; Motorway Axis</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-manrope tracking-tight leading-[1.08] text-white">
                Urban City Lahore
                <span className="block text-gold mt-1 text-2xl sm:text-3xl lg:text-4xl font-extrabold">
                  &amp; Commercial Vista
                </span>
              </h1>

              <p className="text-sm text-white/80 font-light leading-relaxed">
                Lahore&apos;s flagship master-planned smart city at the convergence of <strong className="text-white font-medium">Main GT Road</strong>, <strong className="text-white font-medium">M-2</strong> &amp; <strong className="text-white font-medium">M-11 Sialkot Motorway</strong> — uniting City Oasis, City Tech, City Fest &amp; City Venture on flexible 3.5-year plans.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`https://wa.me/${contactDetails.companyWhatsapp}?text=Hello%20MBS%20Properties,%20please%20share%20Urban%20City%20Lahore%20and%20Commercial%20Vista%203.5-year%20payment%20plans.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold uppercase tracking-wider shadow-[0_6px_22px_rgba(37,211,102,0.35)] transition-all"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Inquire on WhatsApp</span>
                </a>
                <Link
                  href="/commercial#commercial-vista"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gold hover:bg-gold-400 text-navy-950 text-xs font-bold uppercase tracking-wider transition-all shadow-lg"
                >
                  <span>Commercial Vista Specs</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Crisp Framed 4K Gate Viewport (7 cols — Ultra-Sharp Retina Density) */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-gold/50 shadow-[0_25px_70px_rgba(0,0,0,0.65)] bg-[#040811]">
                <Image
                  src="/projects/urban-city-vista-gate-4k.jpg"
                  alt="Urban City Lahore & Commercial Vista Grand Entrance Gate on GT Road"
                  fill
                  priority
                  quality={100}
                  unoptimized={true}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#060F1A]/85 backdrop-blur-md border border-gold/40 text-gold text-[10px] font-bold uppercase tracking-wider">
                    <MapPin className="w-3 h-3" />
                    <span>Main GT Road Gateway • Commercial Vista</span>
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-600/90 text-white text-[10px] font-bold uppercase tracking-wider">
                    Booking Open
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Metric Horizontal KPI Ribbon */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {stats.map((item) => (
              <div
                key={item.label}
                className="p-4 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-sm"
              >
                <span className="text-[10px] uppercase tracking-[0.2em] text-gold font-bold block">
                  {item.label}
                </span>
                <span className="text-sm sm:text-base font-extrabold text-white font-manrope mt-1 block">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════ */}
      {/* 2. MODERN BENTO ARCHITECTURE & AUTHORIZED MANDATE SECTION        */}
      {/* ════════════════════════════════════════════════════════════════ */}
      <section className="py-14 sm:py-20 bg-[#F4F1EA] dark:bg-[#050C16] border-b border-black/5 dark:border-white/10 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left Bento Block: Institutional Mandate & Direct Plan (5 cols) */}
            <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0B1F33] border border-black/8 dark:border-gold/30 p-7 sm:p-9 shadow-lg flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] uppercase tracking-[0.22em] font-bold text-gold">
                    Authorized Channel Mandate
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-gold/15 text-gold-700 dark:text-gold text-[10px] font-bold">
                    3.5-Yr Plans
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold font-manrope text-navy dark:text-white leading-tight mb-4">
                  Institutional Advisory for Greater Lahore&apos;s Fastest Corridor
                </h2>

                <p className="text-xs sm:text-sm text-neutral-600 dark:text-white/75 leading-relaxed font-light mb-5">
                  Represented officially by <strong className="text-navy dark:text-white font-semibold">{legalCredentials.legalEntityName}</strong>, Urban City Lahore provides high-velocity growth across residential sectors and the flagship <strong className="text-navy dark:text-gold font-semibold">Commercial Vista</strong> boulevard under direct computerized developer allotments.
                </p>

                <div className="p-4 rounded-xl bg-neutral-50 dark:bg-black/30 border border-black/5 dark:border-white/10 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-500 dark:text-white/50">SECP CUIN:</span>
                    <span className="font-mono font-bold text-navy dark:text-gold">{legalCredentials.secpCuin}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-500 dark:text-white/50">FBR NTN &amp; DNFBP:</span>
                    <span className="font-mono font-bold text-navy dark:text-gold">{legalCredentials.fbrNtn}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-black/8 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/credentials"
                  className="text-xs font-bold text-gold-700 dark:text-gold hover:underline uppercase tracking-wider"
                >
                  Verify Credentials →
                </Link>
                <a
                  href={`https://wa.me/${contactDetails.companyWhatsapp}?text=Hello%20MBS%20Properties,%20please%20share%20Urban%20City%20Lahore%20and%20Commercial%20Vista%20booking%20schedule.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-navy text-white dark:bg-gold dark:text-navy-950 text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
                >
                  <span>Request Payment Plan</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Bento Grid: 2x2 Feature Cards (7 cols) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.number}
                    className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#0B1F33] border border-black/8 dark:border-white/10 hover:border-gold/60 transition-all shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-mono font-extrabold text-gold px-2.5 py-1 rounded bg-gold/10 border border-gold/25">
                          {pillar.number}
                        </span>
                        <span className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                          <Icon className="w-5 h-5" />
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-extrabold text-navy dark:text-white font-manrope mb-2">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-neutral-600 dark:text-white/70 leading-relaxed font-light">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
