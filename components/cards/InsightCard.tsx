import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Clock, BookmarkCheck } from 'lucide-react';
import { Insight } from '@/types';

export function InsightCard({ insight }: { insight: Insight }) {
  return (
    <article className="group flex flex-col bg-white dark:bg-navy-900 rounded-sm overflow-hidden border border-black/8 dark:border-white/10 hover:border-gold/50 dark:hover:border-gold/50 transition-all duration-300 shadow-sm hover:shadow-lg">
      <div className="relative aspect-[16/9] overflow-hidden bg-navy-950">
        <Image
          src={insight.heroImage}
          alt={insight.title}
          fill
          unoptimized={insight.heroImage.startsWith('/')}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 to-transparent" />
        <div className="absolute top-3.5 left-3.5">
          <span className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider bg-navy-950/90 text-gold backdrop-blur-sm rounded border border-gold/30">
            {insight.category}
          </span>
        </div>
        <div className="absolute bottom-3 left-3.5 flex items-center gap-3 text-xs text-white/75">
          <span className="flex items-center gap-1 text-[11px]">
            <Clock className="w-3 h-3 text-gold" />
            {insight.readTime}
          </span>
          <span>•</span>
          <span className="text-[11px]">{insight.publishedAt}</span>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-navy dark:text-ivory group-hover:text-gold dark:group-hover:text-gold transition-colors duration-200 line-clamp-2">
            {insight.title}
          </h3>
          <p className="mt-2.5 text-xs text-neutral-600 dark:text-neutral-300 line-clamp-3 leading-relaxed">
            {insight.summary}
          </p>

          <div className="mt-4 pt-3 border-t border-black/5 dark:border-white/5">
            <div className="flex items-start gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
              <BookmarkCheck className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
              <span className="line-clamp-1 italic text-[11px]">
                {insight.keyTakeaways[0]}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-black/5 dark:border-white/5 flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-wider text-neutral-400">
            Advisory Briefing
          </span>
          <Link
            href={`/insights/${insight.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-navy dark:text-ivory group-hover:text-gold transition-colors"
          >
            <span>Read Briefing</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
