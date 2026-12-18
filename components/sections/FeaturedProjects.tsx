'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { projects } from '@/data/projects';
import { ProjectCard } from '../cards/ProjectCard';
import { Reveal } from '../motion/Reveal';

const DEVELOPER_FILTERS = [
  'All Developments',
  'ABS Developers',
  'Urban City Lahore',
  'Etihad Town',
];

export function FeaturedProjects() {
  const [activeFilter, setActiveFilter] = useState<string>('All Developments');

  const filteredProjects =
    activeFilter === 'All Developments'
      ? projects
      : projects.filter((p) => p.developer === activeFilter);

  return (
    <section className="py-24 sm:py-32 bg-[#050B14] text-white relative">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 pb-8 border-b border-white/10">
          <div>
            <Reveal>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-bold text-[#C8A45D] mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>The Master Portfolio</span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-[0.06em] text-white font-manrope leading-tight">
                Iconic Developments <br />
                <span className="text-[#C8A45D] font-serif italic font-normal">
                  &amp; Prime Allocations
                </span>
              </h2>
            </Reveal>
          </div>

          {/* Developer Filter Tabs — Trump.com Luxury Style */}
          <Reveal delay={0.2}>
            <div className="flex flex-wrap items-center gap-2.5">
              {DEVELOPER_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-bold transition-all duration-300 ${
                    activeFilter === filter
                      ? 'bg-[#C8A45D] text-[#050B14] shadow-[0_2px_15px_rgba(200,164,93,0.35)]'
                      : 'bg-white/5 text-white/70 border border-white/15 hover:border-[#C8A45D] hover:text-[#C8A45D]'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Project Cards Grid — 3 Column Luxury Display */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={0.08 * idx}>
                <ProjectCard project={project} priority={idx === 0} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <div className="py-24 text-center border border-white/10 bg-white/5">
              <p className="text-white/50 text-sm tracking-wider uppercase">
                No active projects listed in this filter.
              </p>
            </div>
          </Reveal>
        )}

        {/* Bottom Full Directory Action */}
        <div className="mt-16 text-center">
          <Reveal delay={0.1}>
            <Link
              href="/projects"
              className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border border-[#C8A45D] text-[#C8A45D] hover:bg-[#C8A45D] hover:text-[#050B14] text-xs font-black uppercase tracking-[0.22em] transition-all duration-300 shadow-md group"
            >
              <span>Explore Complete Master Directory</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
