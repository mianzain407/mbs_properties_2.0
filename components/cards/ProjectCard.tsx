'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Building2, ArrowUpRight, Sparkles } from 'lucide-react';
import { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
}

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}`} className="block group">
      <article className="relative overflow-hidden bg-[#07131F] border border-white/10 group-hover:border-[#C8A45D]/80 transition-all duration-500 shadow-xl group-hover:shadow-[0_12px_36px_rgba(200,164,93,0.18)]">
        {/* Image — full-bleed luxury aspect ratio */}
        <div className="relative aspect-[3/4] overflow-hidden bg-[#050D18]">
          <Image
            src={project.heroImage}
            alt={project.title}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
          />

          {/* Top Badges — Always visible */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10 pointer-events-none">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] bg-[#060F1A]/95 text-[#C8A45D] border border-[#C8A45D]/40 backdrop-blur-md">
              <Building2 className="w-3 h-3 text-[#C8A45D]" />
              {project.developer}
            </span>
            <span className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider bg-white/10 text-white/90 backdrop-blur-md border border-white/15">
              {project.status}
            </span>
          </div>

          {/* Default Title & Location Overlay (Bottom) — Fades out subtly on hover */}
          <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#060F1A] via-[#060F1A]/80 to-transparent pt-20 pb-5 px-5 transition-opacity duration-300 group-hover:opacity-0">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#C8A45D] uppercase tracking-wider mb-1">
              <MapPin className="w-3 h-3 text-[#C8A45D] shrink-0" />
              <span>{project.location.area}, {project.location.city}</span>
            </div>
            <h3 className="text-white font-extrabold text-xl uppercase tracking-wide leading-tight line-clamp-1 font-manrope">
              {project.title}
            </h3>
            <p className="text-white/60 text-xs mt-1 font-light line-clamp-1">
              {project.indicativePriceRange}
            </p>
          </div>

          {/* Hover Overlay — Trump.com Editorial Style: Slides smoothly from bottom */}
          <div className="absolute inset-0 z-20 flex flex-col justify-end translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out bg-gradient-to-t from-[#060F1A] via-[#060F1A]/95 to-[#060F1A]/40 p-6">
            <div className="space-y-3">
              <div className="flex items-center gap-1 text-[10px] font-bold text-[#C8A45D] uppercase tracking-[0.2em]">
                <Sparkles className="w-3 h-3" />
                <span>{project.assetClass}</span>
              </div>

              <h3 className="text-white font-black text-2xl uppercase tracking-wide leading-tight font-manrope">
                {project.title}
              </h3>

              <div className="flex items-center gap-1.5 text-xs text-[#C8A45D]">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{project.location.area}, {project.location.city}</span>
              </div>

              <p className="text-white/70 text-xs font-light leading-relaxed line-clamp-3">
                {project.tagline}
              </p>

              {/* Price / Down Payment Pill */}
              <div className="pt-1">
                <span className="inline-block px-3 py-1 bg-[#C8A45D]/15 border border-[#C8A45D]/40 text-[#C8A45D] text-[11px] font-semibold tracking-wide">
                  {project.indicativePriceRange}
                </span>
              </div>

              {/* Gold View Action Button */}
              <div className="pt-2">
                <div className="inline-flex items-center justify-between w-full py-2.5 px-4 bg-[#C8A45D] text-[#060F1A] text-xs font-bold uppercase tracking-[0.2em] transition-all group-hover:bg-[#d4b47a]">
                  <span>Explore Allocation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
