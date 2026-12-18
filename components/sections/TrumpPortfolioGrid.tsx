'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Award, Sparkles } from 'lucide-react';
import { Reveal } from '../motion/Reveal';

export function TrumpPortfolioGrid() {
  const divisions = [
    {
      id: 'abs-developers',
      title: 'ABS DEVELOPERS',
      subtitle: 'Skyscrapers & Vertical Landmarks',
      description: 'Home to Burj Quaid (82-Storey Tallest Tower of Pakistan) and the iconic Pearl One high-rise series in Bahria Town.',
      badge: 'Authorized Partner',
      image: '/projects/burj-quaid-snug.jpg',
      imagePosition: 'object-contain object-bottom',
      href: '/projects?developer=ABS+Developers',
      accent: 'Burj Quaid • Pearl One Courtyard • Pearl One Tower',
    },
    {
      id: 'urban-city-lahore',
      title: 'URBAN CITY LAHORE',
      subtitle: 'Mega Smart City Corridor',
      description: 'A transformative multi-thousand-acre smart-planned community along Main GT Road & the M-2 / M-11 Motorway interchange.',
      badge: 'Authorized Partner',
      image: '/projects/urban-city-official.jpg',
      imagePosition: 'object-cover object-center',
      href: '/projects?developer=Urban+City+Lahore',
      accent: 'City Venture Commercial • 3.5-Year Flexible Plans',
    },
    {
      id: 'etihad-town',
      title: 'ETIHAD TOWN',
      subtitle: 'LDA-Approved Benchmark Living',
      description: 'Premier LDA-sanctioned gated master development on Main Raiwind Road with delivered luxury living and thriving commercial boulevards.',
      badge: 'Authorized Partner',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
      imagePosition: 'object-cover object-center',
      href: '/projects?developer=Etihad+Town',
      accent: 'Phase 5 Priority • Phases 1–5 Allocations & Resale',
    },
  ];

  return (
    <section className="bg-[#050B14] py-16 sm:py-24 border-y border-white/10 relative">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-[#C8A45D]/40 bg-[#C8A45D]/10 text-[#C8A45D] text-[11px] font-bold uppercase tracking-[0.25em] mb-4">
              <Award className="w-3.5 h-3.5" />
              <span>Three Authorized Portfolios</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-[0.08em] text-white font-manrope">
              The World of MBS Properties
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-3 text-sm sm:text-base text-white/60 font-light max-w-2xl mx-auto leading-relaxed">
              Explore official allocations across Pakistan&apos;s three most prestigious developers. Direct developer covenants, certified titles, and transparent pricing.
            </p>
          </Reveal>
        </div>

        {/* Trump.com Style Big Interactive Media Tiles (3 Large Columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {divisions.map((item, idx) => (
            <Reveal key={item.id} delay={0.15 * idx}>
              <Link
                href={item.href}
                className="group relative block h-[520px] sm:h-[600px] overflow-hidden bg-[#0A1424] border border-white/15 hover:border-[#C8A45D] transition-all duration-500 shadow-2xl"
              >
                {/* Background Visual with Trump.com Zoom Effect */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className={`${item.imagePosition} transition-transform duration-700 ease-out group-hover:scale-108`}
                  />
                  {/* Cinematic Dark Gradient Layers */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-[#050B14]/60 to-black/30 group-hover:via-[#050B14]/75 transition-colors duration-500" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                </div>

                {/* Top Corner Authorization Badge */}
                <div className="absolute top-5 left-5 right-5 z-10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#050B14]/90 backdrop-blur-md border border-[#C8A45D]/50 text-[#C8A45D] text-[10px] font-bold uppercase tracking-[0.2em]">
                    <Sparkles className="w-3 h-3" />
                    {item.badge}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-white/50 font-mono">
                    0{idx + 1}
                  </span>
                </div>

                {/* Center / Bottom Content Card */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8 flex flex-col justify-end">
                  <span className="text-xs uppercase font-bold tracking-[0.22em] text-[#C8A45D] mb-1.5 block">
                    {item.subtitle}
                  </span>

                  <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-[0.06em] text-white font-manrope leading-tight mb-2 group-hover:text-[#C8A45D] transition-colors duration-300">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#C8A45D]/90 font-medium mb-3">
                    {item.accent}
                  </p>

                  <p className="text-xs sm:text-[13px] text-white/70 font-light leading-relaxed line-clamp-3 mb-6">
                    {item.description}
                  </p>

                  {/* Trump.com Style Gold Action Button */}
                  <div className="pt-2">
                    <span className="inline-flex items-center justify-between w-full py-3.5 px-5 bg-transparent border border-[#C8A45D] text-[#C8A45D] group-hover:bg-[#C8A45D] group-hover:text-[#050B14] text-xs font-bold uppercase tracking-[0.22em] transition-all duration-300 shadow-md">
                      <span>Explore Portfolio</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </div>
                </div>

                {/* Subtle Hairline Hover Highlight */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#C8A45D]/60 pointer-events-none transition-all duration-500" />
              </Link>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}

