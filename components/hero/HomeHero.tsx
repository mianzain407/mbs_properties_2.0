'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, MessageSquare, ShieldCheck, Award, Building2, Sparkles } from 'lucide-react';
import { contactDetails } from '@/data/navigation';
import { Reveal } from '../motion/Reveal';

export function HomeHero() {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <section className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center pt-28 pb-12 overflow-hidden bg-navy-950 text-ivory">
      {/* Background Weather & Atmospheric Twilight Clouds Visual */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/hero/weather-sky.jpg"
          alt="Breathtaking Twilight Sunset Weather Sky"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Dark navy gradient overlay: Solid midnight navy on left for pristine typography legibility, fading into dramatic twilight sunset sky on right */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/10" />
        {/* Atmospheric top and bottom vignettes */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/60 via-transparent to-navy-950/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-between min-h-[75vh]">
        {/* Main 2-Column Hero Grid: Editorial Text on Left, Full-Height Burj Quaid Skyscraper on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pt-2 sm:pt-4 pb-0">
          
          {/* Left Column: Institutional Value Proposition */}
          <div className="lg:col-span-7 xl:col-span-6 flex flex-col justify-center py-6 sm:py-10 text-center sm:text-left z-10">
            <Reveal delay={0.1} direction="down">
              {/* Institutional Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-gold/40 bg-gold/10 backdrop-blur-md text-gold text-xs font-semibold uppercase tracking-[0.2em] mb-6">
                <Award className="w-3.5 h-3.5 text-gold" />
                <span>{contactDetails.partnerStatus}</span>
              </div>
            </Reveal>

            {/* Cinematic Headline */}
            <Reveal delay={0.2} direction="up">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-ivory font-manrope leading-[1.06]">
                Architectural Gravitas. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-ivory via-gold-200 to-gold font-normal font-serif italic">
                  Fiduciary Precision.
                </span>
              </h1>
            </Reveal>

            {/* Subtitle & Value Promise */}
            <Reveal delay={0.3} direction="up">
              <p className="mt-5 text-sm sm:text-base md:text-lg text-ivory/80 max-w-xl font-light leading-relaxed">
                Led by Founder & CEO <strong className="text-ivory font-medium">{contactDetails.founderAndCeo}</strong> and {contactDetails.partnerTitle} <strong className="text-ivory font-medium">{contactDetails.partnerName}</strong>, MBS Properties advises high-value investors and Overseas Pakistanis on vetted allocations across landmark ABS Developers projects—headlined by <span className="text-gold font-medium">Burj Quaid</span> (Pakistan&apos;s 82-Storey Tallest Skyscraper), <span className="text-gold font-medium">Pearl One Courtyard</span>, and <span className="text-gold font-medium">Pearl One Tower</span>.
              </p>
            </Reveal>

            {/* Dual CTAs: Explore + WhatsApp Advisor (Without phone number) */}
            <Reveal delay={0.4} direction="up">
              <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 max-w-lg mx-auto sm:mx-0">
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded bg-gold text-navy-950 text-xs font-bold uppercase tracking-[0.16em] hover:bg-gold-400 transition-all duration-300 shadow-md group"
                >
                  <span>Explore Opportunities</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                {/* WhatsApp Advisor — Number removed per request */}
                <a
                  href={`https://wa.me/${contactDetails.whatsappNumber}?text=Hello%20MBS%20Properties,%20I%20would%20like%20to%20schedule%20an%20investment%20consultation.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded border border-white/20 bg-white/5 backdrop-blur-md text-ivory text-xs font-semibold uppercase tracking-[0.16em] hover:border-gold hover:text-gold hover:bg-gold/5 transition-all duration-300 group"
                >
                  <MessageSquare className="w-4 h-4 text-gold transition-transform duration-200 group-hover:scale-110" />
                  <span>WhatsApp Advisor</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Full-Cover Burj Quaid Skyscraper — 100% Uncropped, Clean, Moved Upward with Small Margin from Top */}
          <div className="lg:col-span-5 xl:col-span-6 relative flex flex-col justify-end self-stretch -mt-10 sm:-mt-14 lg:-mt-22 xl:-mt-26 pt-2 sm:pt-4">
            <Reveal delay={0.25} direction="left" className="w-full h-full flex items-end">
              <div 
                className="relative w-full h-[520px] sm:h-[620px] lg:h-[740px] xl:h-[820px] 2xl:h-[880px] flex items-end justify-center lg:justify-end group cursor-pointer select-none"
                onClick={() => setShowDetails((prev) => !prev)}
              >
                {/* Architectural Tag on Top of Image — Appears ONLY ON HOVER (Clean view by default per user request) */}
                <div className={`absolute top-2 sm:top-3 z-30 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-950/90 border border-gold/50 text-gold text-[10px] sm:text-xs uppercase font-extrabold tracking-[0.2em] backdrop-blur-md shadow-2xl pointer-events-none transition-all duration-300 ${
                  showDetails 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'
                }`}>
                  <Sparkles className="w-3.5 h-3.5 text-gold shrink-0 animate-pulse" />
                  <span>Tallest Building of Pakistan</span>
                </div>

                {/* Official Burj Quaid Picture — 100% Full Uncropped Image Covering the Area */}
                <div className="relative w-full h-full">
                  <Image
                    src="/projects/burj-quaid-snug.png"
                    alt="Burj Quaid - Pakistan's Tallest Skyscraper by ABS Developers"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-contain object-bottom filter drop-shadow-[0_25px_60px_rgba(0,0,0,0.95)] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                  {/* Subtle soft bottom melt into ground base */}
                  <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent pointer-events-none" />
                </div>

                {/* Default Hint Badge: Visible only when NOT hovered */}
                <div className={`absolute bottom-5 z-20 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-950/85 border border-gold/30 text-gold text-[10px] uppercase font-bold tracking-[0.18em] backdrop-blur-md shadow-lg transition-opacity duration-300 pointer-events-none ${
                  showDetails ? 'opacity-0' : 'opacity-85 group-hover:opacity-0'
                }`}>
                  <Sparkles className="w-3 h-3 text-gold animate-pulse" />
                  <span>Hover to View Burj Quaid Details</span>
                </div>

                {/* Hover-Activated Editorial Details Overlay — Shows ONLY when hovered or tapped */}
                <div 
                  className={`absolute inset-0 z-30 flex flex-col justify-end p-6 sm:p-8 bg-gradient-to-t from-navy-950/98 via-navy-950/85 to-transparent backdrop-blur-[2px] transition-all duration-500 ease-out ${
                    showDetails 
                      ? 'opacity-100 pointer-events-auto' 
                      : 'opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto'
                  }`}
                >
                  <div className={`space-y-3.5 text-left transition-transform duration-500 ease-out ${
                    showDetails ? 'translate-y-0' : 'translate-y-4 group-hover:translate-y-0'
                  }`}>
                    {/* Eyebrow Tag */}
                    <div className="flex items-center gap-2 text-gold text-xs uppercase font-bold tracking-[0.22em]">
                      <Sparkles className="w-3.5 h-3.5 text-gold shrink-0" />
                      <span>Newly Launched • Pakistan&apos;s Tallest Tower</span>
                    </div>

                    {/* Title & Height Stack */}
                    <div>
                      <div className="flex flex-wrap items-baseline gap-3">
                        <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ivory tracking-tight font-manrope drop-shadow-md">
                          BURJ QUAID
                        </h3>
                        <span className="text-sm sm:text-base font-serif italic text-gold font-normal">
                          82 Storeys • 941 Ft
                        </span>
                      </div>

                      <p className="mt-2 text-xs sm:text-sm text-white/85 font-light leading-relaxed max-w-md">
                        ABS Developers&apos; historic national landmark in DHA City on the M-9 Motorway axis. Twin architectural towers with skybridge, branded residences, corporate sky offices, and 6-year staged Shariah plan.
                      </p>
                    </div>

                    {/* Metric Indicators */}
                    <div className="flex flex-wrap items-center gap-4 text-xs pt-1">
                      <div className="flex items-center gap-1.5 text-white/90">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                        <span className="font-semibold text-ivory">941 Feet</span>
                        <span className="text-white/60">(82 Floors)</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-white/90">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                        <span className="font-semibold text-ivory">DHA City</span>
                        <span className="text-white/60">(M-9 Axis)</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-white/90">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                        <span className="font-semibold text-gold">6-Year Plan</span>
                      </div>
                    </div>

                    {/* Action Link Button */}
                    <div className="pt-2">
                      <Link
                        href="/projects/burj-quaid"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-gradient-to-r from-gold-500 via-gold to-gold-400 text-navy-950 font-bold text-xs uppercase tracking-[0.14em] hover:brightness-110 transition-all shadow-[0_4px_20px_rgba(200,164,93,0.35)]"
                      >
                        <span>Explore Burj Quaid Allocation</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>

              </div>
            </Reveal>
          </div>
        </div>

        {/* Fiduciary Pillars Bar */}
        <Reveal delay={0.5} direction="up">
          <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-gold-300 font-semibold">
                  Trust First
                </p>
                <p className="text-xs text-white/70 mt-0.5 font-light">
                  Direct Developer Allotment & Clean Title
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Building2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-gold-300 font-semibold">
                  ABS Developers
                </p>
                <p className="text-xs text-white/70 mt-0.5 font-light">
                  Authorized Partner • Official Payment Plans
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Award className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-gold-300 font-semibold">
                  Overseas Desk
                </p>
                <p className="text-xs text-white/70 mt-0.5 font-light">
                  RDA & Remittance Compliance Support
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="relative w-8 h-6 shrink-0">
                <Image
                  src="/brand/mbs-logo-white.png"
                  alt="MBS"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-gold-300 font-semibold">
                  Lahore Principal Base
                </p>
                <p className="text-xs text-white/70 mt-0.5 font-light">
                  On-Ground Physical Verification
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Reference-Style Scroll Indicator */}
      <div className="absolute bottom-3 left-6 sm:left-12 z-20 hidden md:flex items-center gap-2 text-[10px] tracking-[0.22em] uppercase text-white/50 font-medium pointer-events-none">
        <div className="w-4 h-6 rounded-full border border-white/30 flex items-start justify-center p-0.5">
          <div className="w-1 h-1.5 rounded-full bg-gold animate-bounce" />
        </div>
        <span>Scroll</span>
      </div>
    </section>
  );
}

