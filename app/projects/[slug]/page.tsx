import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { projects } from '@/data/projects';
import { ProjectGallery } from '@/components/project/ProjectGallery';
import { ProjectSpecs } from '@/components/project/ProjectSpecs';
import { ProjectPaymentPlanView } from '@/components/project/ProjectPaymentPlanView';
import { ConsultationForm } from '@/components/forms/ConsultationForm';
import {
  MapPin,
  ShieldCheck,
  ChevronRight,
  CheckCircle2,
  Award,
  Phone,
  MessageSquare,
} from 'lucide-react';
import { contactDetails } from '@/data/navigation';

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: `${project.title} | ${project.developer} - MBS Advisory Allocation Profile`,
    description: project.overview.slice(0, 160),
    keywords: [
      project.title,
      `${project.title} Payment Plan`,
      `${project.title} ${project.location.area}`,
      `${project.developer} Authorized Partner`,
      'MBS Properties Project Profile',
    ],
    alternates: {
      canonical: `https://www.mbsproperties.co/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | ${project.developer} - MBS Properties`,
      description: project.overview.slice(0, 160),
      url: `https://www.mbsproperties.co/projects/${project.slug}`,
      images: [{ url: project.heroImage, alt: project.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | MBS Properties`,
      description: project.overview.slice(0, 160),
      images: [project.heroImage],
    },
  };
}

export default function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  const projectSchema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: `${project.title} - ${project.developer}`,
    description: project.overview,
    url: `https://www.mbsproperties.co/projects/${project.slug}`,
    image: project.heroImage,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'PKR',
      price: project.indicativePriceRange,
      availability: 'https://schema.org/InStock',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: project.location.city,
      streetAddress: project.location.area,
      addressCountry: 'PK',
    },
  };

  return (
    <div className="bg-ivory dark:bg-navy-950 transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />
      {/* Top Breadcrumb & Status Banner */}
      <div className="pt-28 pb-8 sm:pt-36 sm:pb-10 bg-gradient-to-b from-[#EFECE4] via-[#F4F1EA] to-[#F7F5EF] dark:from-[#06121D] dark:via-[#071522] dark:to-[#0B1F33] text-navy dark:text-ivory border-b border-black/[0.06] dark:border-gold/15 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-navy/60 dark:text-white/50 mb-4">
            <Link href="/" className="hover:text-gold-700 dark:hover:text-gold transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3 h-3 text-gold-600 dark:text-gold/60" />
            <Link href="/projects" className="hover:text-gold-700 dark:hover:text-gold transition-colors">
              Projects
            </Link>
            <ChevronRight className="w-3 h-3 text-gold-600 dark:text-gold/60" />
            <span className="text-navy/80 dark:text-white/80 font-medium">{project.title}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-gold/15 border border-gold/40 text-gold-700 dark:text-gold text-xs font-semibold uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5" />
                  {project.developer}
                </span>
                <span className="px-2.5 py-1 rounded bg-black/5 dark:bg-white/10 text-navy/80 dark:text-white/80 text-xs uppercase tracking-wider font-medium">
                  {project.assetClass}
                </span>
                <span className="px-2.5 py-1 rounded bg-gold text-navy-950 text-xs uppercase tracking-wider font-bold">
                  {project.status}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-navy dark:text-ivory font-manrope">
                {project.title}
              </h1>
              <p className="mt-2 text-base sm:text-lg text-neutral-700 dark:text-white/70 font-light">
                {project.tagline}
              </p>
            </div>

            {/* Quick Action Badges */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`https://wa.me/${contactDetails.whatsappNumber}?text=Inquiring%20about%20allocation%20in%20${encodeURIComponent(project.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-gold text-navy-950 text-xs uppercase tracking-wider font-bold hover:bg-gold-400 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Priority Allocation Desk</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column (8 cols): Visuals, Overview, Thesis, Specs */}
          <div className="lg:col-span-8 space-y-12">
            {/* Gallery */}
            <ProjectGallery images={project.gallery} title={project.title} />

            {/* Overview Editorial */}
            <div className="bg-white dark:bg-navy-900 rounded-sm p-6 sm:p-8 border border-black/8 dark:border-white/10 shadow-sm">
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-gold">
                Architectural Overview
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-navy dark:text-ivory mt-1">
                Development Context & Philosophy
              </h2>
              <p className="mt-4 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed font-light">
                {project.overview}
              </p>

              {/* Architectural Highlights */}
              <div className="mt-8 pt-6 border-t border-black/5 dark:border-white/5">
                <h4 className="text-xs uppercase tracking-wider font-semibold text-gold mb-3">
                  Signature Engineering & Design Highlights
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.architecturalHighlights.map((hl, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
                      <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span className="leading-snug">{hl}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Investment Thesis Box */}
            <div className="p-6 sm:p-8 rounded-sm bg-navy-950 text-ivory border border-gold/30 shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck className="w-5 h-5 text-gold" />
                <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold">
                  Fiduciary Investment Thesis
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-ivory font-manrope">
                {project.investmentThesis.headline}
              </h3>
              <p className="text-xs text-white/60 mt-1 font-light">
                Analyzed and vetted under MBS Properties Private Wealth Risk Framework.
              </p>

              <div className="mt-6 space-y-3 pt-6 border-t border-white/10">
                {project.investmentThesis.points.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-white/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-2" />
                    <span className="leading-relaxed">{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Payment Plan & Installment Architecture */}
            <ProjectPaymentPlanView
              paymentPlan={project.paymentPlan}
              projectTitle={project.title}
            />

            {/* Structural & Fiduciary Specifications Table */}
            <ProjectSpecs specs={project.specifications} />

            {/* Location & Connectivity */}
            <div className="bg-white dark:bg-navy-900 rounded-sm p-6 sm:p-8 border border-black/8 dark:border-white/10 shadow-sm">
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-gold">
                Strategic Node
              </span>
              <h3 className="text-xl font-bold tracking-tight text-navy dark:text-ivory mt-1">
                Location & Transit Connectivity
              </h3>
              <div className="mt-4 flex items-start gap-2 text-sm text-neutral-600 dark:text-neutral-300">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>{project.location.landmark}, {project.location.area}, {project.location.city}</span>
              </div>

              <div className="mt-6 pt-4 border-t border-black/5 dark:border-white/5 space-y-2">
                {project.location.connectivity.map((conn, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold/60" />
                    <span>{conn}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (4 cols): Sticky Advisory Summary & Inquiry Form */}
          <div className="lg:col-span-4 space-y-8">
            {/* Quick Mandate Card */}
            <div className="p-6 rounded-sm bg-white dark:bg-navy-900 border border-gold/40 shadow-md">
              <span className="text-[10px] uppercase tracking-wider text-gold font-bold block">
                Portfolio Allocation Status
              </span>
              <p className="text-2xl font-bold text-navy dark:text-ivory mt-1">
                {project.indicativePriceRange}
              </p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 font-light">
                Subject to unit availability and private partner allocation.
              </p>

              <div className="mt-6 space-y-3 text-xs border-y border-black/5 dark:border-white/5 py-4">
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500">Developer</span>
                  <span className="font-semibold text-navy dark:text-ivory">{project.developer}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500">Expected Handover</span>
                  <span className="font-semibold text-navy dark:text-ivory">{project.completionYear}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500">Partnership Role</span>
                  <span className="font-semibold text-gold text-right">{project.partnershipBadge}</span>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={`tel:${contactDetails.phonePrimary}`}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded border border-navy/20 dark:border-white/20 text-navy dark:text-ivory hover:border-gold hover:text-gold text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-gold" />
                  <span>Call Advisory Desk</span>
                </a>
              </div>
            </div>

            {/* Targeted Consultation Form */}
            <div className="sticky top-24">
              <ConsultationForm
                defaultProject={project.title}
                className="border-gold/30 shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
