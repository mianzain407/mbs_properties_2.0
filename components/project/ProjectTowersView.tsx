'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ProjectTower } from '@/types';
import { Building2, CheckCircle2, Sparkles } from 'lucide-react';

interface ProjectTowersViewProps {
  towers: ProjectTower[];
  projectTitle: string;
}

export function ProjectTowersView({ towers, projectTitle }: ProjectTowersViewProps) {
  const [activeTab, setActiveTab] = useState(0);

  if (!towers || towers.length === 0) return null;

  return (
    <div className="bg-white dark:bg-navy-900 rounded-sm p-6 sm:p-8 border border-black/8 dark:border-white/10 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-black/8 dark:border-white/10">
        <div>
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-gold flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5" />
            ABS Developers Master High-Rise Complex
          </span>
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-navy dark:text-ivory mt-1 tracking-tight">
            The Three Towers of {projectTitle}
          </h3>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1 max-w-2xl font-light">
            An iconic tripartite vertical development in Tipu Sultan Block, Bahria Town Lahore, featuring dedicated commercial podiums, Punjab&apos;s tallest residential skyscraper, and pioneering green bio-architecture.
          </p>
        </div>

        {/* Desktop & Mobile Tab Selectors */}
        <div className="flex items-center gap-1.5 bg-neutral-100 dark:bg-navy-950 p-1.5 rounded-sm border border-black/5 dark:border-white/5 shrink-0">
          {towers.map((tower, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-xs transition-all duration-200 ${
                activeTab === idx
                  ? 'bg-gold text-navy-950 shadow-sm font-bold'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-navy dark:hover:text-white'
              }`}
            >
              {tower.name}
            </button>
          ))}
        </div>
      </div>

      {/* Active Tower Detailed View */}
      {towers[activeTab] && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Tower High-Resolution Visual */}
          <div className="lg:col-span-5 relative w-full aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] rounded-sm overflow-hidden bg-navy-950 border border-gold/30 shadow-md group">
            <Image
              src={towers[activeTab].image}
              alt={`${towers[activeTab].name} - ${projectTitle}`}
              fill
              unoptimized={true}
              priority={true}
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-transparent to-transparent pointer-events-none" />

            {/* Storeys & Status Floating Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              <span className="px-3 py-1 bg-gold text-navy-950 text-[10px] font-extrabold uppercase tracking-[0.2em] rounded-xs shadow-md">
                {towers[activeTab].storeys}
              </span>
              {towers[activeTab].height && (
                <span className="px-2.5 py-0.5 bg-navy-950/90 text-ivory border border-gold/40 text-[9px] font-mono font-semibold tracking-wider rounded-xs backdrop-blur-sm">
                  {towers[activeTab].height}
                </span>
              )}
            </div>

            <div className="absolute bottom-4 left-4 right-4">
              <span className="text-[10px] text-gold uppercase tracking-[0.2em] font-mono font-bold block mb-0.5">
                Official ABS Architectural Render
              </span>
              <p className="text-white font-serif font-bold text-lg sm:text-xl drop-shadow-md">
                {towers[activeTab].name}
              </p>
              <p className="text-white/80 text-xs font-light">
                {towers[activeTab].tagline}
              </p>
            </div>
          </div>

          {/* Tower Information & Real ABS Specifications */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-gold bg-gold/10 px-2.5 py-1 rounded-xs border border-gold/20">
                  {towers[activeTab].status}
                </span>
                <span className="text-xs text-neutral-500 font-mono">
                  Tipu Sultan Block • Bahria Town
                </span>
              </div>

              <h4 className="text-2xl font-serif font-bold text-navy dark:text-ivory mt-3">
                {towers[activeTab].tagline}
              </h4>

              <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-light">
                {towers[activeTab].description}
              </p>
            </div>

            {/* Unit Configurations */}
            <div className="p-4 rounded-sm bg-neutral-50 dark:bg-navy-950/60 border border-black/5 dark:border-white/5">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-gold block mb-2.5">
                Official Unit Inventory & Configurations
              </span>
              <div className="flex flex-wrap gap-2">
                {towers[activeTab].unitTypes.map((u, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 bg-white dark:bg-navy-900 border border-black/10 dark:border-white/10 text-xs font-medium text-navy dark:text-ivory rounded-xs shadow-xs"
                  >
                    {u}
                  </span>
                ))}
              </div>
            </div>

            {/* Signature Features */}
            <div>
              <h5 className="text-xs uppercase font-bold tracking-[0.2em] text-gold mb-3 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Tower Engineering & Lifestyle Amenities
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {towers[activeTab].highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-neutral-700 dark:text-neutral-300">
                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span className="leading-snug">{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Mini Grid of All 3 Towers */}
            <div className="pt-4 border-t border-black/8 dark:border-white/10">
              <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-semibold block mb-3">
                Select Tower Perspective:
              </span>
              <div className="grid grid-cols-3 gap-3">
                {towers.map((t, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTab(idx)}
                    className={`p-2 rounded-xs border text-left transition-all ${
                      activeTab === idx
                        ? 'border-gold bg-gold/5 shadow-xs'
                        : 'border-black/10 dark:border-white/10 hover:border-gold/50'
                    }`}
                  >
                    <span className="text-[10px] font-bold text-gold uppercase tracking-wider block">
                      {t.name}
                    </span>
                    <span className="text-xs font-semibold text-navy dark:text-ivory block truncate">
                      {t.storeys}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
