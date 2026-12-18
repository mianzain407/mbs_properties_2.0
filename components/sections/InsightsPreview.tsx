import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { insights } from '@/data/insights';
import { InsightCard } from '../cards/InsightCard';
import { Reveal } from '../motion/Reveal';

export function InsightsPreview() {
  return (
    <section className="py-24 sm:py-32 bg-[#060F1A] text-white transition-colors border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <Reveal>
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C8A45D] block mb-3">
                Market Intelligence
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-[0.06em] text-white font-manrope">
                Advisory Intelligence &amp; Research
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-3 text-sm sm:text-base text-white/65 font-light max-w-xl leading-relaxed">
                Independent analysis covering Pakistani macroeconomic fundamentals, taxation frameworks, currency hedging, and developmental milestone audits.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#C8A45D] hover:text-white transition-colors py-3 px-5 border border-[#C8A45D]/40 hover:border-[#C8A45D]"
            >
              <span>View All Briefings</span>
              <ArrowUpRight className="w-4 h-4 text-[#C8A45D]" />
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
