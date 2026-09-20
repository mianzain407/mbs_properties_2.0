import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { insights } from '@/data/insights';
import { InsightCard } from '../cards/InsightCard';
import { Reveal } from '../motion/Reveal';

export function InsightsPreview() {
  return (
    <section className="py-20 sm:py-28 bg-ivory dark:bg-navy-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <Reveal>
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold">
                Market Perspectives
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-navy dark:text-ivory font-manrope">
                Advisory Intelligence & Research
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 font-light max-w-xl">
                Rigorous analysis covering Pakistani macroeconomic fundamentals, taxation frameworks, and ABS Developers construction track records.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy dark:text-ivory hover:text-gold transition-colors py-2 px-4 rounded border border-black/10 dark:border-white/10"
            >
              <span>View All Briefings</span>
              <ArrowUpRight className="w-4 h-4 text-gold" />
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {insights.slice(0, 3).map((insight, idx) => (
            <Reveal key={insight.id} delay={0.1 * idx}>
              <InsightCard insight={insight} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
