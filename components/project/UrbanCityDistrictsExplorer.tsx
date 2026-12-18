'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { MessageSquare, CheckCircle2, Compass, ArrowRight } from 'lucide-react';
import { contactDetails } from '@/data/navigation';

interface UrbanDistrict {
  id: string;
  prefix: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  highlights: string[];
  pinLeft: string;
  pinTop: string;
}

const URBAN_DISTRICTS: UrbanDistrict[] = [
  {
    id: 'city-oasis',
    prefix: 'CITY',
    name: 'OASIS',
    tagline: 'Waterfront Lagoon Resort & Luxury Residences',
    category: 'Resort & Waterfront Living',
    description:
      'Designed around serene turquoise lagoons, curved architectural boulevards, and resort-grade promenades delivering peaceful waterfront living.',
    highlights: [
      'Lagoon-facing resort apartments & curated waterfront villas',
      'Lush green walkways, marina promenades & family recreation parks',
      '3.5-year flexible installment plan with authorized allotment',
    ],
    pinLeft: '25%',
    pinTop: '38%',
  },
  {
    id: 'city-tech',
    prefix: 'CITY',
    name: 'TECH',
    tagline: 'High-Rise Commercial Towers & Smart Tech Hub',
    category: 'Vertical Business & Smart Hub',
    description:
      'The modern illuminated skyline core of Urban City Lahore featuring smart corporate towers, IT business hubs, and high-density commercial suites.',
    highlights: [
      'Dedicated corporate skyscrapers & technology enterprise zones',
      'Automated smart-grid infrastructure & high-speed fiber network',
      'Strong long-term commercial rental & capital appreciation yield',
    ],
    pinLeft: '61%',
    pinTop: '21%',
  },
  {
    id: 'city-fest',
    prefix: 'CITY',
    name: 'FEST',
    tagline: 'Illuminated Retail Promenade, Dining & Entertainment',
    category: 'High-Street Commercial & Lifestyle',
    description:
      'A vibrant 24/7 commercial entertainment boulevard featuring flagship retail outlets, fine-dining avenues, cinema complexes, and family attractions.',
    highlights: [
      '150-foot wide illuminated main commercial retail boulevard',
      'Ideal for high-footfall retail brands, cafes & commercial plazas',
      'Direct access from Main GT Road & Motorway interchange',
    ],
    pinLeft: '24%',
    pinTop: '82%',
  },
  {
    id: 'city-venture',
    prefix: 'CITY',
    name: 'VENTURE',
    tagline: 'Master Residential Plots, Villas & Commercial Vista',
    category: 'Flagship Residential & Commercial',
    description:
      'The flagship launch district along the Main GT Road & M-2 / M-11 corridor uniting modern residential plots, villas, and Commercial Vista retail plazas.',
    highlights: [
      'Residential plots (3, 5, 10 Marla & 1 Kanal) + Commercial Vista plazas',
      'Underground electrification, wide carpeted roads & grand mosques',
      'Backed by authorized MBS Properties direct developer booking',
    ],
    pinLeft: '66%',
    pinTop: '84%',
  },
];

export function UrbanCityDistrictsExplorer() {
  const [activeDistrict, setActiveDistrict] = useState<UrbanDistrict>(URBAN_DISTRICTS[3]);

  return (
    <section className="relative w-full my-6">
      <div className="relative w-full rounded-2xl overflow-hidden bg-[#060D17] text-white border border-gold/40 shadow-2xl">
        {/* Top Header Strip */}
        <div className="px-4 sm:px-7 py-3.5 sm:py-4 bg-gradient-to-r from-[#071322] via-[#0B1F33] to-[#071322] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-gold/15 border border-gold/40 flex items-center justify-center text-gold shrink-0">
              <Compass className="w-4 h-4" />
            </span>
            <div>
              <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-gold font-manrope">
                URBAN CITY LAHORE — 4 MASTER DISTRICTS
              </h2>
              <p className="text-[10px] sm:text-xs text-white/60">
                Click any district marker on the master aerial view to explore allocations
              </p>
            </div>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/30 text-[10px] font-bold uppercase tracking-wider text-gold">
            Authorized Channel Partner
          </span>
        </div>

        {/* Full-Width Interactive Aerial Master Showcase (Matches Screenshot Design) */}
        <div className="relative w-full aspect-[16/9] bg-[#040811] overflow-hidden select-none">
          <Image
            src="/projects/urban-city-districts-master.avif"
            alt="Urban City Lahore — City Oasis, City Tech, City Fest & City Venture Master Aerial Map"
            fill
            priority
            unoptimized={true}
            sizes="100vw"
            className="object-cover object-center"
          />

          {/* Subtle cinematic contrast overlay so white labels pop crisply */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/25 pointer-events-none" />

          {/* 4 Interactive District Hotspots (Matching Screenshot Callouts) */}
          {URBAN_DISTRICTS.map((district) => {
            const isActive = activeDistrict.id === district.id;
            return (
              <button
                key={district.id}
                type="button"
                onClick={() => setActiveDistrict(district)}
                style={{ left: district.pinLeft, top: district.pinTop }}
                aria-label={`Explore ${district.prefix} ${district.name}`}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 group text-left transition-all duration-300 ${
                  isActive ? 'scale-105 z-30' : 'hover:scale-105 opacity-90 hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-2 sm:gap-3 pb-1 sm:pb-1.5 border-b border-dashed border-white/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                  {/* Glowing Circular Hotspot Dot */}
                  <span className="relative flex items-center justify-center w-5 h-5 sm:w-8 sm:h-8 rounded-full border border-white/70 bg-black/35 backdrop-blur-xs shrink-0">
                    {isActive && (
                      <span className="absolute inset-0 rounded-full bg-gold/60 animate-ping" />
                    )}
                    <span
                      className={`w-2.5 h-2.5 sm:w-4 sm:h-4 rounded-full transition-colors shadow-[0_0_12px_rgba(255,255,255,0.95)] ${
                        isActive ? 'bg-gold' : 'bg-white group-hover:bg-gold'
                      }`}
                    />
                  </span>

                  {/* Label: CITY OASIS / TECH / FEST / VENTURE */}
                  <div className="flex items-baseline gap-1 sm:gap-1.5 whitespace-nowrap">
                    <span className="text-[8px] sm:text-[11px] font-bold tracking-[0.14em] text-white/90 uppercase">
                      {district.prefix}
                    </span>
                    <span
                      className={`text-sm sm:text-2xl md:text-3xl font-black tracking-[0.04em] uppercase font-manrope transition-colors ${
                        isActive ? 'text-gold' : 'text-white group-hover:text-gold'
                      }`}
                    >
                      {district.name}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active District Details Bar */}
        <div className="p-5 sm:p-7 bg-gradient-to-br from-[#0B1A2C] via-[#071322] to-[#040A12] border-t border-gold/30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-gold/20 border border-gold/40 text-gold text-[10px] font-bold uppercase tracking-wider">
                  {activeDistrict.category}
                </span>
                <span className="text-xs font-mono text-white/50">
                  Urban City Lahore • 3.5-Year Flexible Plans
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white font-manrope">
                {activeDistrict.prefix} {activeDistrict.name} — {activeDistrict.tagline}
              </h3>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed font-light">
                {activeDistrict.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                {activeDistrict.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 text-[11px] sm:text-xs text-white/85 bg-black/30 p-2.5 rounded-lg border border-white/10"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-2.5">
              <a
                href={`https://wa.me/${contactDetails.companyWhatsapp}?text=${encodeURIComponent(
                  `Hello MBS Properties, I would like official payment plans and available allocations in Urban City Lahore (${activeDistrict.prefix} ${activeDistrict.name}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_4px_16px_rgba(37,211,102,0.35)]"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>Inquire {activeDistrict.prefix} {activeDistrict.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              {/* Quick District Switcher Buttons */}
              <div className="grid grid-cols-4 gap-1.5">
                {URBAN_DISTRICTS.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setActiveDistrict(d)}
                    className={`py-2 px-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border transition-all ${
                      activeDistrict.id === d.id
                        ? 'bg-gold text-navy-950 border-gold'
                        : 'bg-white/5 text-white/70 border-white/10 hover:border-gold/50 hover:text-gold'
                    }`}
                  >
                    {d.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
