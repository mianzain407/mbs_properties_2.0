'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/projects';
import { ProjectCard } from '../cards/ProjectCard';
import { Reveal } from '../motion/Reveal';

export function FeaturedProjects() {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const categories = [
    'All',
    'Luxury Residential',
    'Commercial & Mixed-Use',
  ];

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.assetClass === activeFilter);

  return (
    <section className="py-20 sm:py-28 bg-neutral-50 dark:bg-navy-900/50 transition-colors border-y border-black/5 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Category Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <Reveal>
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold">
                Curated Opportunities
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-navy dark:text-ivory font-manrope">
                Benchmark Portfolio
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 font-light max-w-xl">
                Rigorous selection of premier developments in high-density growth nodes, headlined by benchmark ABS Developers projects.
              </p>
            </Reveal>
          </div>

          {/* Filter Pills */}
          <Reveal delay={0.2}>
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={`px-3.5 py-1.5 text-xs rounded uppercase tracking-wider font-medium transition-all ${
                    activeFilter === cat
                      ? 'bg-navy text-ivory dark:bg-gold dark:text-navy-950 font-semibold shadow-sm'
                      : 'bg-white dark:bg-navy-800 text-neutral-600 dark:text-neutral-300 border border-black/5 dark:border-white/10 hover:border-gold'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={0.1 * idx}>
              <ProjectCard project={project} priority={idx === 0} />
            </Reveal>
          ))}
        </div>

        {/* Bottom Callout & Link */}
        <div className="mt-14 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy dark:text-ivory hover:text-gold dark:hover:text-gold transition-colors py-2 px-4 rounded border border-black/10 dark:border-white/15"
          >
            <span>Explore Complete Advisory Portfolio</span>
            <ArrowUpRight className="w-4 h-4 text-gold" />
          </Link>
        </div>
      </div>
    </section>
  );
}
