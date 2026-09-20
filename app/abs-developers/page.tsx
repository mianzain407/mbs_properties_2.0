import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHeader } from '@/components/hero/PageHeader';
import { projects } from '@/data/projects';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { ConsultationCta } from '@/components/sections/ConsultationCta';
import { Award, ShieldCheck, Building, Layers, HardHat } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { contactDetails } from '@/data/navigation';

export const metadata: Metadata = {
  title: 'Authorized Partner of ABS Developers | Burj Quaid, Pearl One Portfolio',
  description:
    'MBS Properties is an Authorized Partner of ABS Developers, advising high-value investors and Overseas Pakistanis on landmark developments including Burj Quaid (82-Storey Skyscraper), Pearl One Courtyard, and Pearl One Tower.',
  keywords: [
    'ABS Developers Authorized Partner',
    'ABS Developers Lahore',
    'ABS Developers Official Payment Plans',
    'Burj Quaid ABS Developers',
    'Pearl One Courtyard Bahria Town',
    'Pearl One Tower Bahria Town',
    'ABS Developers Projects Overview',
  ],
  alternates: {
    canonical: 'https://www.mbsproperties.co/abs-developers',
  },
  openGraph: {
    title: 'Authorized Partner of ABS Developers | MBS Properties',
    description:
      'Official partner representation and vetted allocations for Burj Quaid, Pearl One Courtyard, and Pearl One Tower.',
    url: 'https://www.mbsproperties.co/abs-developers',
    images: [{ url: '/projects/burj-quaid-snug.png', width: 810, height: 967, alt: 'ABS Developers Portfolio & Burj Quaid' }],
  },
};

export default function AbsDevelopersPage() {
  const absProjects = projects.filter((p) => p.developer === 'ABS Developers');

  const engineeringPillars = [
    {
      icon: HardHat,
      title: 'Structural Execution Velocity',
      desc: 'ABS Developers has established a respected benchmark in Bahria Town Lahore for disciplined concrete pouring schedules and mechanical execution pacing.',
    },
    {
      icon: Building,
      title: 'Modern High-Rise Engineering',
      desc: 'Signature vertical developments designed with advanced acoustic and thermal glazing, high-speed destination elevators, and multi-redundant utilities.',
    },
    {
      icon: Layers,
      title: 'Prime Bahria Town Core Locations',
      desc: 'Strategically positioned within Sector C and major commercial axes, ensuring rapid transit access to the Lahore Ring Road and central urban corridors.',
    },
    {
      icon: ShieldCheck,
      title: 'Direct Developer Coordination',
      desc: 'As an Authorized Partner, MBS Properties ensures transparent allotment processing under official developer pricing schedules without intermediary markups.',
    },
  ];

  return (
    <>
      <PageHeader
        category="Strategic Partnership"
        title="Authorized Partner of ABS Developers"
        description="MBS Properties provides direct authorized client representation, official inventory access, and on-ground construction tracking for ABS Developers landmark developments in Bahria Town Lahore."
        breadcrumbs={[{ label: 'ABS Developers' }]}
      />

      {/* Corporate Overview & Partnership Synergy */}
      <section className="py-20 sm:py-28 bg-ivory dark:bg-navy-950 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <Reveal>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-gold/10 border border-gold/40 text-gold text-xs font-semibold uppercase tracking-wider mb-4">
                  <Award className="w-3.5 h-3.5" />
                  <span>{contactDetails.partnerStatus}</span>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy dark:text-ivory font-manrope">
                  The Benchmark for High-Rise Development & National Landmarks
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-6 space-y-4 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">
                  <p>
                    ABS Developers is renowned across Pakistan for delivering high-density, high-specification vertical architecture—from the benchmark <em>Pearl One</em> series in Bahria Town Lahore to the historic 82-storey, 941-foot <strong>Burj Quaid</strong>, officially designed as Pakistan&apos;s tallest skyscraper.
                  </p>
                  <p>
                    As an <strong>Authorized Partner of ABS Developers</strong>, MBS Properties works directly alongside developer leadership to provide clients with verified unit inventories, official staged installment schedules, and transparent legal documentation with zero intermediary markups.
                  </p>
                  <p>
                    For domestic and Overseas Pakistanis, we bridge the geographic gap by conducting physical on-ground inspections, certifying milestone progress, and securing authentic developer receipts.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.2} direction="left">
                <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-black/10 dark:border-white/10 shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80"
                    alt="Pearl One Courtyard by ABS Developers"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 p-4 rounded bg-navy-950/90 backdrop-blur-md border border-white/10 text-ivory">
                    <p className="text-xs uppercase tracking-wider text-gold font-semibold">
                      Flagship Landmark
                    </p>
                    <p className="text-sm font-medium mt-0.5">
                      Pearl One Courtyard • Sector C, Bahria Town Lahore
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Merits */}
      <section className="py-20 sm:py-24 bg-neutral-50 dark:bg-navy-900/50 transition-colors border-y border-black/5 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold">
              Engineering Hallmarks
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-navy dark:text-ivory font-manrope">
              Why Investors Choose ABS Developments
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {engineeringPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={0.1 * idx}>
                  <div className="h-full p-6 rounded-sm bg-white dark:bg-navy-900 border border-black/8 dark:border-white/10 shadow-sm flex flex-col justify-between hover:border-gold transition-colors">
                    <div>
                      <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold mb-4">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-bold text-navy dark:text-ivory">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Authorized Projects Showcase */}
      <section className="py-20 sm:py-28 bg-ivory dark:bg-navy-950 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold">
                Complete Developer Portfolio
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-navy dark:text-ivory font-manrope">
                ABS Developers Landmark Developments
              </h2>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 font-light">
                Official inventory allocations represented by {contactDetails.brandName} with verified flexible installment plans.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              <span>100% Shariah Compliant</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {absProjects.map((project, idx) => (
              <ProjectCard key={project.id} project={project} priority={idx < 2} />
            ))}
          </div>
        </div>
      </section>

      {/* Official Payment Architecture Overview */}
      <section className="py-16 sm:py-20 bg-neutral-100 dark:bg-[#07131F] border-t border-black/5 dark:border-white/5 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold">
              Financial Integrity
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-navy dark:text-ivory font-manrope">
              ABS Developers Payment Framework
            </h2>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 font-light">
              Structured to accommodate high-value resident and overseas investors with institutional certainty.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-sm bg-white dark:bg-navy-900 border border-gold/30 shadow-sm">
              <span className="text-xs font-bold text-gold uppercase tracking-wider block mb-2">
                Structure 01
              </span>
              <h3 className="text-lg font-bold text-navy dark:text-ivory">
                4-Year Flexible Plans
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-2 leading-relaxed">
                Featured on Pearl One Courtyard (Towers 1, 2, 3). 10% down payment booking from PKR 10 Lac, followed by 48 monthly and semi-annual milestone installments.
              </p>
            </div>

            <div className="p-6 rounded-sm bg-white dark:bg-navy-900 border border-gold/30 shadow-sm">
              <span className="text-xs font-bold text-gold uppercase tracking-wider block mb-2">
                Structure 02
              </span>
              <h3 className="text-lg font-bold text-navy dark:text-ivory">
                Exclusive 50/50 Architecture
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-2 leading-relaxed">
                Featured on ABS Central. Pay 50% across 36 monthly installments and the remaining 50% balance ONLY at the time of key handover and physical possession.
              </p>
            </div>

            <div className="p-6 rounded-sm bg-white dark:bg-navy-900 border border-gold/30 shadow-sm">
              <span className="text-xs font-bold text-gold uppercase tracking-wider block mb-2">
                Structure 03
              </span>
              <h3 className="text-lg font-bold text-navy dark:text-ivory">
                Delivered & 100% Shariah Compliant
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-2 leading-relaxed">
                Delivered corporate suites at Pearl One Tower ready for immediate rental yield, backed by 100% Riba-Free contracts and official refund guarantees across all towers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Advisory Mandate CTA */}
      <ConsultationCta defaultProject="Pearl One Courtyard (Luxury Residential)" />
    </>
  );
}
