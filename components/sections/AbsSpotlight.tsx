'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Award, ShieldCheck, Sparkles } from 'lucide-react';
import { Reveal } from '../motion/Reveal';

export function AbsSpotlight() {
  const societies = [
    {
      id: 'abs-developers',
      name: 'ABS Developers',
      role: 'Authorized Partner',
      headline: 'Vertical Skyscrapers & National Monuments',
      tagline: 'Burj Quaid (82 Storeys) • Pearl One Courtyard • Pearl One Tower',
      description:
        "Pakistan's premier high-rise engineering organization, pioneering Pakistan's tallest skyscraper (Burj Quaid at 941 ft) and landmark vertical communities in Bahria Town.",
      badge: "Burj Quaid & Pearl One Series",
      image: '/projects/burj-quaid-flagship.jpg',
      imageFit: 'object-cover object-center',
      stats: [
        { label: 'Tallest Tower', value: '82 Storeys' },
        { label: 'Compliance', value: '100% Shariah' },
        { label: 'Flagship Core', value: 'Bahria Town & DHA' },
      ],
      filterSlug: 'abs',
    },
    {
      id: 'urban-city-lahore',
      name: 'Urban City Lahore',
      role: 'Authorized Partner',
      headline: 'Smart Megacity Master Corridor',
      tagline: 'City Venture Commercial District & Modern Master Community',
      description:
        'A multi-thousand-acre smart-planned urban corridor situated at the convergence of M-2, M-11, and GT Road, delivering high-velocity capital appreciation and flexible 3.5-year plans.',
      badge: 'Motorway & GT Road Axis',
      image: '/projects/urban-city-official.jpg',
      imageFit: 'object-cover object-center',
      stats: [
        { label: 'Scale', value: 'Mega Smart City' },
        { label: 'Allocation', value: 'Prime Boulevard' },
        { label: 'Connectivity', value: 'M-2 & M-11 Axis' },
      ],
      filterSlug: 'urban',
    },
    {
      id: 'etihad-town',
      name: 'Etihad Town',
      role: 'Authorized Partner',
      headline: 'LDA-Approved Benchmark Gated Community',
      tagline: 'Phase 5 Priority • Phases 1, 2, 3, 4 & 5 Residential & Commercial',
      description:
        'The premier LDA-approved gated luxury development on Main Raiwind Road. Combining delivered executive living, thriving commercial boulevards, and immediate possession security.',
      badge: '100% LDA Approved',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      imageFit: 'object-cover object-center',
      stats: [
        { label: 'Legal Status', value: '100% LDA Approved' },
        { label: 'Possession', value: 'Ready to Move' },
        { label: 'Prime Location', value: 'Main Raiwind Road' },
      ],
      filterSlug: 'etihad',
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#060F1A] text-white relative overflow-hidden border-t border-white/5">
      {/* Background Architectural Grid & Subtle Radial Glow */}
      <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#C8A45D_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#C8A45D]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header — Trump.com Editorial Grandeur */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#C8A45D]/40 bg-[#C8A45D]/10 text-[#C8A45D] text-[11px] font-bold uppercase tracking-[0.25em] mb-4">
              <Award className="w-3.5 h-3.5" />
              <span>Three Sovereign Authorizations</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-[0.06em] text-white font-manrope">
              Authorized Developer Portfolios
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-4 text-base sm:text-lg text-white/70 font-light leading-relaxed">
              MBS Properties holds official authorization across three defining developers of Punjab. We grant private investors direct, transparent allocation with zero broker markups.
            </p>
          </Reveal>
        </div>

        {/* 3 Developer Cards — Luxury Architectural Style */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {societies.map((society, idx) => (
            <Reveal key={society.id} delay={0.15 * idx}>
              <div className="group relative flex flex-col h-full bg-[#0B1F33]/70 rounded-none border border-white/10 hover:border-[#C8A45D]/80 transition-all duration-500 shadow-xl overflow-hidden">

                {/* Visual Header / Media */}
                <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#07131F]">
                  <Image
                    src={society.image}
                    alt={society.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className={`${society.imageFit} transition-transform duration-700 ease-out group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F33] via-[#0B1F33]/30 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#060F1A]/90 backdrop-blur-md border border-[#C8A45D]/40 text-[#C8A45D] text-[10px] font-bold uppercase tracking-[0.16em]">
                      <Sparkles className="w-3 h-3" />
                      {society.badge}
                    </span>
                    <span className="px-2.5 py-1 bg-white/10 backdrop-blur-md text-white/90 text-[10px] uppercase font-semibold tracking-wider">
                      Authorized
                    </span>
                  </div>

                  {/* Floating Developer Title */}
                  <div className="absolute bottom-3 left-4 right-4">
                    <h3 className="text-2xl font-black uppercase tracking-wide text-white font-manrope">
                      {society.name}
                    </h3>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs uppercase font-bold tracking-[0.18em] text-[#C8A45D] mb-1.5">
                      {society.headline}
                    </p>
                    <p className="text-xs font-medium text-white/90 mb-3">
                      {society.tagline}
                    </p>
                    <p className="text-xs sm:text-[13px] text-white/65 font-light leading-relaxed">
                      {society.description}
                    </p>

                    {/* Stats Highlights */}
                    <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-3 gap-2 text-center">
                      {society.stats.map((stat, sIdx) => (
                        <div key={sIdx} className="bg-white/5 p-2 rounded-xs border border-white/5">
                          <p className="text-[10px] uppercase tracking-wider text-white/50">{stat.label}</p>
                          <p className="text-xs font-bold text-white mt-0.5">{stat.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Action Link */}
                  <div className="mt-6 pt-4 border-t border-white/10">
                    <Link
                      href="/projects"
                      className="inline-flex items-center justify-between w-full py-3 px-4 bg-[#C8A45D]/15 hover:bg-[#C8A45D] border border-[#C8A45D]/40 text-[#C8A45D] hover:text-[#060F1A] text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 group/btn"
                    >
                      <span>Explore Portfolio</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>

              </div>
            </Reveal>
          ))}
        </div>

        {/* Fiduciary Assurance Bar */}
        <Reveal delay={0.4}>
          <div className="mt-14 p-6 sm:p-8 bg-[#0B1F33]/90 border border-[#C8A45D]/30 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#C8A45D]/15 border border-[#C8A45D]/40 flex items-center justify-center text-[#C8A45D] shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-bold uppercase tracking-wider text-white">
                  Direct Developer Covenant &amp; Allotment Integrity
                </h4>
                <p className="text-xs sm:text-sm text-white/70 font-light mt-0.5">
                  Official booking receipts issued directly by developer accounts. Zero intermediary premium or speculative markup.
                </p>
              </div>
            </div>

            <Link
              href="/contact"
              className="shrink-0 px-6 py-3 bg-[#C8A45D] hover:bg-[#d4b47a] text-[#060F1A] text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 shadow-md"
            >
              Consult an Advisor
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
