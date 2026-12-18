'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, MessageSquare } from 'lucide-react';
import { contactDetails } from '@/data/navigation';
import { Reveal } from '../motion/Reveal';

export function HomeHero() {
  return (
    <section className="relative h-screen min-h-[750px] flex flex-col items-center justify-center overflow-hidden bg-[#040810] text-white">

      {/* Full-bleed background image with cinematic gradient */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero/weather-sky.jpg"
          alt="MBS Properties - Luxury Architectural Skyline"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-102"
        />
        {/* Trump.com signature dark vignette overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-[#050B14]/65 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#050B14]/90" />
      </div>

      {/* Centered Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 w-full max-w-5xl mx-auto pt-16 sm:pt-20">

        {/* Top Authorized Kicker Badge */}
        <Reveal delay={0.1} direction="down">
          <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 px-4 py-1.5 mb-6 border border-[#C8A45D]/60 bg-[#050B14]/80 backdrop-blur-md rounded-full shadow-lg">
            <span className="text-[#C8A45D] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D] animate-pulse" />
              Authorized Partner:
            </span>
            <ul className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-white/90 text-[10px] sm:text-[11px] font-medium tracking-wide">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D] shrink-0 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                <span>ABS Developers</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D] shrink-0 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                <span>Urban City Lahore</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D] shrink-0 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                <span>Etihad Town</span>
              </li>
            </ul>
          </div>
        </Reveal>

        {/* Monumental Headline — Trump.com Brand Style */}
        <Reveal delay={0.2} direction="up">
          <h1 className="font-manrope font-black text-white uppercase tracking-[0.1em] text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-none mb-3 drop-shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
            MBS PROPERTIES
          </h1>
        </Reveal>

        {/* Luxury Gold Serif Italic Sub-Headline */}
        <Reveal delay={0.3} direction="up">
          <p className="font-serif italic text-[#C8A45D] text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal mb-6 drop-shadow-md">
            The Pinnacle of Real Estate Advisory
          </p>
        </Reveal>

        {/* Fiduciary Corporate Subtitle */}
        <Reveal delay={0.4} direction="up">
          <p className="text-white/75 text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-2xl mb-10 drop-shadow-sm">
            Institutional real estate advisory led by{' '}
            <strong className="text-white font-medium">{contactDetails.founderAndCeo}</strong>
            {' '}({contactDetails.founderMembership}) and Partner &amp; Co-Founder{' '}
            <strong className="text-white font-medium">{contactDetails.partnerName}</strong>
            . Direct developer covenants across Pakistan&apos;s most iconic developments.
          </p>
        </Reveal>

        {/* Dual Luxury Action Buttons — Centered */}
        <Reveal delay={0.5} direction="up">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-12 sm:mb-16 w-full max-w-md mx-auto sm:max-w-none">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-9 py-4 bg-[#C8A45D] hover:bg-[#d4b47a] text-[#050B14] font-black text-xs uppercase tracking-[0.22em] transition-all duration-300 shadow-[0_4px_25px_rgba(200,164,93,0.45)] hover:shadow-[0_6px_35px_rgba(200,164,93,0.65)] group"
            >
              <span>Explore Portfolios</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>

            <a
              href={`https://wa.me/${contactDetails.companyWhatsapp}?text=Hello%20MBS%20Properties,%20I%20would%20like%20to%20schedule%20a%20private%20consultation.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-9 py-4 border border-white/40 hover:border-[#C8A45D] bg-black/40 hover:bg-[#C8A45D]/10 text-white hover:text-[#C8A45D] font-bold text-xs uppercase tracking-[0.22em] transition-all duration-300 backdrop-blur-md group"
            >
              <MessageSquare className="w-4 h-4 text-[#C8A45D] transition-transform duration-200 group-hover:scale-110" />
              <span>Private Consultation</span>
            </a>
          </div>
        </Reveal>

        {/* Ticker / Stats Bar */}
        <Reveal delay={0.6} direction="up">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-white/85 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] pt-4 border-t border-white/10">
            <span>3 Authorized Developers</span>
            <span className="text-[#C8A45D]">•</span>
            <span>Burj Quaid (82 Storeys)</span>
            <span className="text-[#C8A45D]">•</span>
            <span>Urban City Lahore</span>
            <span className="text-[#C8A45D]">•</span>
            <span>Etihad Town</span>
            <span className="text-[#C8A45D]">•</span>
            <span>Overseas Client Desk</span>
          </div>
        </Reveal>
      </div>

      {/* Trump.com Minimal Centered Scroll Indicator */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 pointer-events-none">
        <span className="text-[9px] tracking-[0.3em] uppercase text-white/40 font-semibold">Scroll</span>
        <div className="w-4 h-7 rounded-full border border-white/30 flex items-start justify-center p-1">
          <div className="w-1 h-2 rounded-full bg-[#C8A45D] animate-bounce" />
        </div>
      </div>
    </section>
  );
}
