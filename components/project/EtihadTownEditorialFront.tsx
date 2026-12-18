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
} from 'lucide-react';
import { contactDetails } from '@/data/navigation';

interface EtihadTownEditorialFrontProps {
  showBreadcrumb?: boolean;
}

export function EtihadTownEditorialFront({ showBreadcrumb = true }: EtihadTownEditorialFrontProps) {
  const pillars = [
    {
      icon: Building2,
      title: 'Best Quality Infrastructure',
      desc: 'Built to modern urban standards with 150-ft carpeted boulevards, underground utilities, parks, and lasting civic value.',
    },
    {
      icon: Clock,
      title: 'Delivery Before Time',
      desc: 'Proven developer commitment with timely delivery milestones and thriving inhabited communities across delivered phases.',
    },
    {
      icon: ShieldCheck,
      title: '100% LDA-Approved Projects',
      desc: 'Complete regulatory clearance guaranteeing transparent title conveyance, legal security, and peaceful family living.',
    },
    {
      icon: TrendingUp,
      title: 'High Returns & Growth',
      desc: 'Prime Main Raiwind Road & Ring Road SL-3 interchange positioning driving strong capital growth and rental yields.',
    },
  ];

  const featuredPhases = [
    {
      title: 'Etihad Town Phase — V',
      tag: 'Primary Priority • Flagship Launch',
      image: '/projects/etihad-town-official-4k.jpg',
      href: '/etihad-town',
    },
    {
      title: 'Etihad Town Phases I, II, III & IV',
      tag: 'Residential • Commercial • Possession',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
      href: '/commercial',
    },
  ];

  return (
    <div className="w-full">
      {/* ════════════════════════════════════════════════════════════════ */}
      {/* 1. CINEMATIC FULL-BLEED ETIHAD TOWN HERO (Matches Screenshot 1) */}
      {/* ════════════════════════════════════════════════════════════════ */}
      <section className="relative w-full min-h-[540px] sm:min-h-[620px] lg:min-h-[660px] flex items-center overflow-hidden bg-[#060F1A] text-white">
        {/* Background Aerial Gate Image (Instant 4K Direct Serve) */}
        <Image
          src="/projects/etihad-town-official-4k.jpg"
          alt="Etihad Town Lahore Grand Entrance Boulevard"
          fill
          priority
          quality={100}
          unoptimized={true}
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Atmospheric Gradient Overlays for crisp text readability on mobile & desktop */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050D18]/92 via-[#071526]/72 sm:via-[#071526]/45 to-[#060F1A]/25 sm:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060F1A]/80 via-transparent to-[#050D18]/50" />

        {/* Foreground Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 pb-16 sm:pt-28 sm:pb-20">
          {showBreadcrumb && (
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-white/65 mb-5">
              <Link href="/" className="hover:text-gold transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3 h-3 text-gold/70" />
              <Link href="/projects" className="hover:text-gold transition-colors">
                Projects
              </Link>
              <ChevronRight className="w-3 h-3 text-gold/70" />
              <span className="text-gold font-medium">Etihad Town Lahore</span>
            </nav>
          )}

          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1 rounded-full bg-gold/15 border border-gold/45 text-gold text-[9.5px] sm:text-[11px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.2em] mb-4 backdrop-blur-md whitespace-nowrap max-w-full overflow-hidden">
              <Award className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Authorized Partner • Phase 5 Priority &amp; 1–4</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-manrope tracking-tight leading-[1.08] text-white drop-shadow-lg">
              Most Trustworthy
              <br />
              Real Estate Brand
              <br />
              of Pakistan
            </h1>

            <p className="mt-4 sm:mt-5 text-sm sm:text-base text-white/85 font-light leading-relaxed max-w-xl">
              Etihad Town is redefining urban living through premium residential and commercial developments built on quality, trust, and timely delivery — represented across <strong className="text-gold font-semibold">Phases 1, 2, 3, 4 &amp; Phase 5 Priority</strong> by MBS Properties.
            </p>

            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`https://wa.me/${contactDetails.companyWhatsapp}?text=Hello%20MBS%20Properties,%20I%20would%20like%20details%20and%20payment%20plans%20for%20Etihad%20Town%20(Phase%205%20/%20Phases%201-4).`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold uppercase tracking-wider shadow-[0_6px_22px_rgba(37,211,102,0.35)] transition-all"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>Inquire on WhatsApp</span>
              </a>
              <Link
                href="/etihad-town"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gold hover:bg-gold-400 text-navy-950 text-xs font-bold uppercase tracking-wider transition-all shadow-lg"
              >
                <span>Explore All Phases (1–5)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════ */}
      {/* 2. SIGNATURE 3-PANEL OVERLAPPING SHOWCASE (Matches Screenshot 2) */}
      {/* ════════════════════════════════════════════════════════════════ */}
      <section className="relative py-14 sm:py-20 bg-[#EEF3F8] dark:bg-[#050C16] border-b border-black/5 dark:border-white/10 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-6 lg:gap-0">
            
            {/* LEFT PANEL: About Us / Dark Navy Architectural Card (3.5 cols -> 4 cols) */}
            <div className="lg:col-span-3 relative rounded-xl lg:rounded-r-none overflow-hidden bg-[#081A3A] text-white p-7 sm:p-8 flex flex-col justify-between shadow-xl min-h-[340px]">
              {/* Subtle vertical building texture */}
              <Image
                src="/projects/pearl-one-tower-flagship.jpg"
                alt="Architectural backdrop"
                fill
                quality={100}
                unoptimized={true}
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover opacity-25 pointer-events-none"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#081A3A]/90 via-[#081A3A]/80 to-[#051026]/95 pointer-events-none" />

              <div className="relative z-10">
                <span className="text-[10px] uppercase tracking-[0.22em] font-bold text-gold block mb-2">
                  Authorized Mandate
                </span>
                <h2 className="text-2xl font-extrabold font-manrope text-white mb-4">
                  About Us
                </h2>
                <p className="text-xs sm:text-[13px] text-white/80 leading-relaxed font-light">
                  At <strong className="text-white font-semibold">Etihad Town</strong> (represented by MBS Properties Private Limited), we connect discerning families and investors with thoughtfully planned, 100% LDA-approved gated communities. With an emphasis on rapid infrastructure, underground electrification, and on-time delivery, our advisory spans Phases 1, 2, 3, 4 &amp; primary priority allocations in Phase 5.
                </p>
              </div>

              <div className="relative z-10 mt-6 pt-4 border-t border-white/15">
                <Link
                  href="/credentials"
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gold hover:underline"
                >
                  <span>SECP &amp; FBR Verified Partner</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* CENTER PANEL: Elevated White "Why Etihad Town?" Card (5 cols) */}
            <div className="lg:col-span-6 relative z-20 lg:-my-6 rounded-xl bg-white dark:bg-[#0B1F33] text-[#0A224E] dark:text-ivory p-7 sm:p-10 shadow-[0_20px_60px_rgba(7,21,34,0.18)] border border-black/5 dark:border-gold/30 flex flex-col justify-center">
              <div className="mb-7">
                <span className="text-[10px] uppercase tracking-[0.22em] font-bold text-gold block mb-1">
                  Core Institutional Pillars
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold font-manrope text-[#0A224E] dark:text-white">
                  Why Etihad Town?
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-7 gap-y-7">
                {pillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={pillar.title} className="space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-sm sm:text-base font-extrabold text-[#0A224E] dark:text-white leading-snug">
                          {pillar.title}
                        </h3>
                        <span className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                          <Icon className="w-5 h-5" />
                        </span>
                      </div>
                      <p className="text-xs text-neutral-600 dark:text-white/70 leading-relaxed font-light">
                        {pillar.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* RIGHT PANEL: Latest Projects / Phases 1-5 Showcase (3 cols) */}
            <div className="lg:col-span-3 rounded-xl lg:rounded-l-none bg-[#0D3B82] dark:bg-[#09285A] text-white p-7 sm:p-8 flex flex-col justify-between shadow-xl">
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] font-bold text-gold block mb-1.5">
                  All Phases Covered
                </span>
                <h2 className="text-2xl font-extrabold font-manrope text-white mb-5">
                  Latest Phases
                </h2>

                <div className="space-y-5">
                  {featuredPhases.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="block group"
                    >
                      <div className="relative aspect-[16/10] rounded-lg overflow-hidden border border-white/20 group-hover:border-gold transition-colors shadow-md">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          quality={100}
                          unoptimized={true}
                          sizes="(max-width: 1024px) 100vw, 25vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                        <span className="absolute bottom-2 left-2.5 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-gold text-navy-950">
                          {item.tag}
                        </span>
                      </div>
                      <p className="mt-2 text-xs sm:text-sm font-bold text-white group-hover:text-gold transition-colors text-center">
                        {item.title}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/15 text-center">
                <a
                  href={`https://wa.me/${contactDetails.companyWhatsapp}?text=Hello%20MBS%20Properties,%20please%20share%20Etihad%20Town%20Phase%205%20and%20Phases%201-4%20inventory.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-gold hover:underline uppercase tracking-wider"
                >
                  <span>Request Phase 5 Priority Plan</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
