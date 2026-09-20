import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, MapPin, Building2, CheckCircle2 } from 'lucide-react';
import { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
}

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  return (
    <article className="group relative flex flex-col bg-white dark:bg-navy-900 rounded-sm overflow-hidden border border-black/8 dark:border-white/10 hover:border-gold/50 dark:hover:border-gold/50 transition-all duration-300 shadow-sm hover:shadow-xl">
      {/* Image Container with Subtle Zoom */}
      <div className="relative aspect-[16/10] sm:aspect-[16/10] overflow-hidden bg-navy-950">
        <Image
          src={project.heroImage}
          alt={project.title}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider bg-navy-950/90 text-ivory backdrop-blur-sm rounded border border-white/10">
            <Building2 className="w-3 h-3 text-gold" />
            {project.assetClass}
          </span>
          <span className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider bg-gold/90 text-navy-950 backdrop-blur-sm rounded">
            {project.status}
          </span>
        </div>

        {/* Developer Alignment */}
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-white/90">
          <span className="text-[11px] font-medium tracking-wide text-gold-200">
            {project.developer}
          </span>
          <span className="text-[10px] tracking-wider uppercase text-white/70">
            Est. {project.completionYear}
          </span>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Location Line */}
          <div className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400 mb-2">
            <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
            <span className="line-clamp-1">{project.location.area}, {project.location.city}</span>
          </div>

          {/* Title & Tagline */}
          <h3 className="text-xl font-semibold tracking-tight text-navy dark:text-ivory group-hover:text-gold dark:group-hover:text-gold transition-colors duration-200">
            {project.title}
          </h3>
          <p className="mt-1.5 text-xs text-neutral-600 dark:text-neutral-300 line-clamp-2 leading-relaxed">
            {project.tagline}
          </p>

          {/* Payment Plan Highlight Badges */}
          {project.paymentPlan && (
            <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[10px]">
              <span className="px-2 py-0.5 rounded bg-gold/15 text-gold-700 dark:text-gold-300 font-semibold border border-gold/30">
                {project.paymentPlan.downPaymentText.split('(')[0].trim()}
              </span>
              <span className="px-2 py-0.5 rounded bg-navy-50 dark:bg-white/5 text-navy/70 dark:text-ivory/70 border border-black/5 dark:border-white/10">
                {project.paymentPlan.installmentDuration.split('(')[0].trim()}
              </span>
            </div>
          )}

          {/* Institutional Highlights */}
          <div className="mt-4 pt-4 border-t border-black/5 dark:border-white/5 space-y-1.5">
            {project.architecturalHighlights.slice(0, 2).map((hl, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                <span className="line-clamp-1">{hl}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Row */}
        <div className="mt-6 pt-4 border-t border-black/5 dark:border-white/5 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
              Advisory Mandate
            </span>
            <span className="text-xs font-semibold text-navy dark:text-gold">
              {project.indicativePriceRange}
            </span>
          </div>

          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-navy dark:text-ivory group-hover:text-gold transition-colors"
          >
            <span>View Profile</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
