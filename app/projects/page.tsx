'use client';

import React, { useState } from 'react';
import { PageHeader } from '@/components/hero/PageHeader';
import { projects } from '@/data/projects';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { ShieldCheck, Search } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';

export default function ProjectsPage() {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filterTabs = [
    'All',
    'ABS Developers',
    'Urban City Lahore',
    'Etihad Town',
    'Residential',
    'Commercial',
  ];

  const filteredProjects = projects.filter((project) => {
    let matchesCategory = true;
    if (selectedFilter === 'ABS Developers') {
      matchesCategory = project.developer === 'ABS Developers';
    } else if (selectedFilter === 'Urban City Lahore') {
      matchesCategory = project.developer === 'Urban City Lahore';
    } else if (selectedFilter === 'Etihad Town') {
      matchesCategory = project.developer === 'Etihad Town';
    } else if (selectedFilter === 'Residential') {
      matchesCategory = project.assetClass.includes('Residential');
    } else if (selectedFilter === 'Commercial') {
      matchesCategory = project.assetClass.includes('Commercial') || project.assetClass.includes('Retail');
    }

    const matchesSearch =
      searchQuery.trim() === '' ||
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.location.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.developer.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <PageHeader
        category="Curated Opportunities"
        title="Selected Opportunities"
        description="Explore carefully selected real-estate opportunities. Every development represented has undergone rigorous developer benchmarking, title scrutiny, and engineering verification."
        breadcrumbs={[{ label: 'Projects' }]}
      />

      <section className="py-16 sm:py-24 bg-ivory dark:bg-[#071522] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filtering Bar matching Section 06 */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-black/10 dark:border-white/10 mb-12">
            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {filterTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedFilter(tab)}
                  className={`px-4 py-2 text-xs rounded uppercase tracking-wider font-medium transition-all duration-200 ${
                    selectedFilter === tab
                      ? 'bg-navy text-ivory dark:bg-gold dark:text-navy-950 font-bold shadow-xs'
                      : 'bg-white dark:bg-[#0B1F33] text-neutral-600 dark:text-neutral-300 border border-black/5 dark:border-white/10 hover:border-gold'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Keyword Search */}
            <div className="relative max-w-xs w-full">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search developments, areas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs rounded bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10 text-navy dark:text-ivory focus:outline-none focus:border-gold transition-colors"
              />
            </div>
          </div>

          {/* Results Summary */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 text-xs text-neutral-500 dark:text-neutral-400">
            <span>
              Showing {filteredProjects.length} Verified {filteredProjects.length === 1 ? 'Opportunity' : 'Opportunities'}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-gold font-semibold text-[11px] uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                Authorized Partner:
              </span>
              <ul className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-navy dark:text-ivory font-medium">
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                  <span>ABS Developers</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                  <span>Urban City Lahore</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                  <span>Etihad Town</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={0.1 * idx}>
                <ProjectCard project={project} priority={idx === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
