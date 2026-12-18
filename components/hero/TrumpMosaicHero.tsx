'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface MosaicTileProps {
  title: string;
  tag?: string;
  subtitle?: string;
  ctaText?: string;
  image: string;
  href: string;
  imageClass?: string;
  className?: string;
  priority?: boolean;
  ambientContain?: boolean;
  restingClassName?: string;
}

function MosaicTile({
  title,
  tag,
  subtitle,
  ctaText = 'Explore Allocation →',
  image,
  href,
  imageClass = 'object-cover object-center',
  className = '',
  priority = false,
  ambientContain = false,
  restingClassName = '',
}: MosaicTileProps) {
  return (
    <Link
      href={href}
      className={`group relative block w-full overflow-hidden select-none cursor-pointer ${className}`}
    >
      {/* Optional ambient blurred backdrop so wide gates fit 100% edge-to-edge without black bars */}
      {ambientContain && (
        <Image
          src={image}
          alt=""
          aria-hidden="true"
          fill
          quality={60}
          unoptimized={true}
          sizes="(max-width: 768px) 50vw, 35vw"
          className="object-cover object-center scale-110 blur-md brightness-75 opacity-90 pointer-events-none"
        />
      )}

      {/* Background Image with Ultra Smooth Scale & Instant Native Serve */}
      <Image
        src={image}
        alt={title}
        fill
        priority={priority}
        quality={100}
        unoptimized={true}
        sizes="(max-width: 768px) 55vw, (max-width: 1200px) 45vw, 38vw"
        className={`${
          ambientContain ? 'object-contain object-center' : imageClass
        } transition-transform duration-700 ease-out group-hover:scale-[1.06]`}
      />

      {/* Ambient Gradient / Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/25 group-hover:bg-black/60 transition-colors duration-500" />

      {/* 
        Resting State: Exact Trump.com Minimalist Centered Title
        Clean white uppercase bold tracking without clutter
      */}
      <div className={`absolute inset-0 flex items-center justify-center p-3 text-center transition-opacity duration-300 group-hover:opacity-0 group-hover:pointer-events-none ${restingClassName}`}>
        <span className="text-white font-sans font-bold uppercase tracking-[0.24em] text-xs sm:text-sm md:text-base lg:text-[17px] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
          {title}
        </span>
      </div>

      {/* 
        Hover State: Architectural Detail Reveal
        Smooth slide up + fade in on hover
      */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-5 text-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out z-10 bg-black/45 backdrop-blur-[2px]">
        {tag && (
          <span className="text-[#C8A45D] font-mono text-[9px] sm:text-[10px] uppercase font-bold tracking-[0.25em] mb-1 drop-shadow">
            {tag}
          </span>
        )}
        <h3 className="text-white font-serif font-bold text-sm sm:text-base lg:text-lg tracking-[0.16em] uppercase leading-tight drop-shadow-md">
          {title}
        </h3>
        {subtitle && (
          <p className="mt-1.5 text-white/85 text-[10px] sm:text-[11px] leading-snug max-w-[260px] font-sans">
            {subtitle}
          </p>
        )}
        <span className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 bg-[#C8A45D] text-[#0A0D14] text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.2em] rounded-xs shadow-md transition-transform duration-200 group-hover:scale-105">
          {ctaText}
        </span>
      </div>

      {/* Fine Golden Border on Hover */}
      <div className="absolute inset-0 border border-white/0 group-hover:border-[#C8A45D]/40 transition-colors duration-300 pointer-events-none" />
    </Link>
  );
}

export function TrumpMosaicHero() {
  return (
    <section className="w-full h-full bg-[#080C14] overflow-hidden select-none">
      {/* 
        Exact Trump.com Geometry & Dimensions:
        - 3 Equal Master Sections (each 33.33% / 4 of 12 columns):
          1. Left Section (33.3%):
             - Top (60%): 2 columns side-by-side (PEARL ONE TOWER / COMMERCIAL VISTA)
             - Bottom (40%): 1 WIDE panoramic box spanning full width (WORLD OF MBS)
          2. Center Section (33.3%):
             - Top (60%): Flagship Skyscraper (BURJ QUAID)
             - Bottom (40%): Smart Master Community (URBAN CITY LAHORE)
          3. Right Section (33.3%):
             - Top (38%): 1 WIDE panoramic box (ETIHAD TOWN - exact Trump GOLF dimension!)
             - Bottom (62%): 
               - Left (16.6% of screen): Tall high-rise (PEARL ONE COURTYARD - Trump Residential)
               - Right (16.6% of screen): Stacked 2 boxes (OVERSEAS DESK / PRIVATE MANDATE - Trump Lifestyle / Shop)
      */}
      <div className="hidden lg:flex w-full h-full">
        
        {/* ================= SECTION 1: LEFT BLOCK (32% width) ================= */}
        <div className="w-[32%] flex flex-col h-full border-r border-black/20">
          
          {/* Top Row (60% height): 2 tiles side-by-side (Pearl One Courtyard & Commercial Vista) */}
          <div className="flex w-full h-[60%] border-b border-black/20">
            <MosaicTile
              title="PEARL ONE COURTYARD"
              tag="ABS Developers"
              subtitle="G+45 Tallest Luxury High-Rise • Bahria Town"
              ctaText="View Courtyard →"
              image="/projects/pearl-one-tower-flagship.jpg"
              imageClass="object-cover object-center"
              href="/projects/pearl-one-courtyard"
              className="w-1/2 h-full border-r border-black/20"
              priority={true}
            />
            <MosaicTile
              title="COMMERCIAL"
              tag="Commercial Real Estate Portfolio"
              subtitle="Commercial Vista • Etihad Town Commercial • Prime Plazas"
              ctaText="Explore Commercial →"
              image="/projects/commercial-vista-4k.jpg"
              href="/commercial"
              className="w-1/2 h-full"
              priority={true}
            />
          </div>

          {/* Bottom Row (40% height): URBAN CITY LAHORE Official Panoramic Box */}
          <div className="w-full h-[40%]">
            <MosaicTile
              title="URBAN CITY LAHORE"
              tag="City Venture District"
              subtitle="Mega Smart City on GT Road • Prime Boulevard Allocation"
              ctaText="View Society →"
              image="/projects/urban-city-grand-gate-4k.jpg"
              href="/projects/urban-city-lahore"
              className="w-full h-full"
              priority={true}
            />
          </div>

        </div>

        {/* ================= SECTION 2: CENTER COLUMN (36% width - Proportional to Burj Quaid Aspect Ratio) ================= */}
        <div className="w-[36%] h-full border-r border-black/20">
          <MosaicTile
            title="BURJ QUAID"
            tag="ABS Developers Flagship"
            subtitle="Pakistan's Tallest 82-Storey Skyscraper • 941 Feet"
            ctaText="Explore Burj Quaid →"
            image="/projects/burj-quaid-flagship.jpg"
            imageClass="object-cover object-center"
            href="/projects/burj-quaid"
            className="w-full h-full"
            priority={true}
          />
        </div>

        {/* ================= SECTION 3: RIGHT BLOCK (32% width) ================= */}
        <div className="w-[32%] flex flex-col h-full">
          
          {/* Top Box (37% height): ETIHAD TOWN */}
          <div className="w-full h-[37%] border-b border-black/20">
            <MosaicTile
              title="ETIHAD TOWN"
              tag="100% LDA-Approved Living"
              subtitle="Phase 5 Priority & Phases 1–5 • Main Raiwind Road"
              ctaText="Explore Society →"
              image="/projects/etihad-town-official-4k.jpg"
              href="/projects/etihad-town-lahore"
              className="w-full h-full"
              priority={true}
            />
          </div>

          {/* Middle Box (37% height): LIFESTYLE (Exact Same Dimension as Etihad Town, opens Pearl One Courtyard) */}
          <div className="w-full h-[37%] border-b border-black/20">
            <MosaicTile
              title="LIFESTYLE"
              tag="Pearl One Courtyard"
              subtitle="Panoramic Penthouse Living & Curated Luxury"
              ctaText="Explore Lifestyle →"
              image="/hero/lifestyle-penthouse.png"
              href="/projects/pearl-one-courtyard"
              className="w-full h-full"
              priority={true}
            />
          </div>

          {/* Bottom Row (26% height): OVERSEAS DESK & WORLD OF MBS */}
          <div className="flex w-full h-[26%]">
            <MosaicTile
              title="OVERSEAS DESK"
              tag="Global Concierge"
              subtitle="London • Dubai • New York • Riyadh Advisory"
              ctaText="Consult Desk →"
              image="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85"
              href="/contact?desk=overseas"
              className="w-1/2 h-full border-r border-black/20"
              priority={true}
            />
            <MosaicTile
              title="WORLD OF MBS"
              tag="Institutional Advisory"
              subtitle="Our Vision, Heritage & Advisory Philosophy"
              ctaText="Our Story →"
              image="/hero/world-of-mbs.jpg"
              href="/about"
              className="w-1/2 h-full"
              priority={true}
            />
          </div>

        </div>

      </div>

      {/* 
        Mobile & Small Tablet Adaptive Mosaic Grid (equal 2x3 boxes):
        Left Column: Burj Quaid -> Pearl One Courtyard -> Commercial
        Right Column: Etihad Town -> Urban City Lahore -> Overseas Desk
      */}
      <div className="grid lg:hidden grid-cols-2 grid-rows-3 w-full h-full">
        {/* Row 1 Left: BURJ QUAID */}
        <MosaicTile
          title="BURJ QUAID"
          tag="ABS Developers Flagship"
          subtitle="Pakistan's Tallest 82-Storey Skyscraper"
          image="/projects/burj-quaid-flagship.jpg"
          imageClass="object-cover object-center"
          href="/projects/burj-quaid"
          className="border-r border-b border-black/20"
          priority={true}
        />
        {/* Row 1 Right: ETIHAD TOWN (full container fit) */}
        <MosaicTile
          title="ETIHAD TOWN"
          tag="Phase 5 Priority • Phases 1–5"
          subtitle="100% LDA-Approved Living"
          image="/projects/etihad-town-official-4k.jpg"
          imageClass="object-cover object-center"
          href="/projects/etihad-town-lahore"
          className="border-b border-black/20"
          priority={true}
        />
        {/* Row 2 Left: PEARL ONE COURTYARD */}
        <MosaicTile
          title="PEARL ONE COURTYARD"
          tag="ABS Developers"
          subtitle="G+45 Tallest Luxury High-Rise"
          image="/projects/pearl-one-tower-flagship.jpg"
          imageClass="object-cover object-center"
          href="/projects/pearl-one-courtyard"
          className="border-r border-b border-black/20"
          priority={true}
        />
        {/* Row 2 Right: URBAN CITY LAHORE (full height cover on right side) */}
        <MosaicTile
          title="URBAN CITY LAHORE"
          tag="City Venture District"
          subtitle="Mega Smart City on GT Road"
          image="/projects/urban-city-grand-gate-4k.jpg"
          imageClass="object-cover object-center"
          href="/projects/urban-city-lahore"
          className="border-b border-black/20"
          priority={true}
        />
        {/* Row 3 Left: COMMERCIAL */}
        <MosaicTile
          title="COMMERCIAL"
          tag="Commercial Real Estate Portfolio"
          subtitle="Commercial Vista • Etihad Town Commercial"
          image="/projects/commercial-vista-4k.jpg"
          imageClass="object-cover object-center"
          href="/commercial"
          className="border-r border-black/20"
          priority={true}
        />
        {/* Row 3 Right: OVERSEAS DESK */}
        <MosaicTile
          title="OVERSEAS DESK"
          tag="Global Concierge"
          subtitle="London • Dubai • New York • Riyadh Advisory"
          ctaText="Consult Desk →"
          image="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85"
          imageClass="object-cover object-center"
          href="/contact?desk=overseas"
          priority={true}
        />
      </div>
    </section>
  );
}
