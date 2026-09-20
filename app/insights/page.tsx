'use client';

import React, { useState } from 'react';
import { PageHeader } from '@/components/hero/PageHeader';
import { insights } from '@/data/insights';
import { InsightCard } from '@/components/cards/InsightCard';
import { Search, BookOpen } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';

export default function InsightsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    'All',
    'Market Insights',
    'Investment Education',
    'Property Guides',
    'Project Updates',
    'Overseas Investor Guides',
  ];

  const filteredInsights = insights.filter((item) => {
    let matchesCategory = true;
    if (selectedCategory === 'Market Insights') {
      matchesCategory = item.category === 'Market Intelligence';
    } else if (selectedCategory === 'Investment Education') {
      matchesCategory = item.category === 'Regulatory & Tax' || item.category === 'Market Intelligence';
    } else if (selectedCategory === 'Property Guides') {
      matchesCategory = true;
    } else if (selectedCategory === 'Project Updates') {
      matchesCategory = item.category === 'ABS Benchmark';
    } else if (selectedCategory === 'Overseas Investor Guides') {
      matchesCategory = item.category === 'Overseas Advisory' || item.category === 'Regulatory & Tax';
    }

    const matchesSearch =
      searchQuery.trim() === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <PageHeader
        category="Knowledge Platform"
        title="Advisory Insights & Research"
        description="Better information leads to better property decisions. Objective perspectives on Pakistani real estate fundamentals, SBP repatriation mechanisms, and structural engineering audits."
        breadcrumbs={[{ label: 'Insights' }]}
      />

      <section className="py-16 sm:py-24 bg-ivory dark:bg-[#071522] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filtering & Search Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-black/10 dark:border-white/10 mb-12">
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 text-xs rounded uppercase tracking-wider font-medium transition-all ${
                    selectedCategory === cat
                      ? 'bg-navy text-ivory dark:bg-gold dark:text-navy-950 font-bold shadow-xs'
                      : 'bg-white dark:bg-[#0B1F33] text-neutral-600 dark:text-neutral-300 border border-black/5 dark:border-white/10 hover:border-gold'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Keyword Search */}
            <div className="relative max-w-xs w-full">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search briefings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs rounded bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10 text-navy dark:text-ivory focus:outline-none focus:border-gold transition-colors"
              />
            </div>
          </div>

          {/* Insights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
            {filteredInsights.map((insight, idx) => (
              <Reveal key={insight.id} delay={0.1 * idx}>
                <InsightCard insight={insight} />
              </Reveal>
            ))}
          </div>

          {/* Research Distribution Notice */}
          <div className="mt-16 p-8 rounded-sm bg-white dark:bg-[#0B1F33] border border-gold/30 shadow-sm max-w-3xl mx-auto text-center">
            <div className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center mx-auto mb-3">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-navy dark:text-ivory">
              Private Client Research Subscriptions
            </h3>
            <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-400 max-w-md mx-auto leading-relaxed">
              MBS Properties prepares bespoke institutional memoranda on municipal zoning transitions, currency impact modeling, and corporate yield benchmarks for qualified investors.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
