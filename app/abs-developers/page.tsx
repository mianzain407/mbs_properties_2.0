import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/hero/PageHeader';
import { projects } from '@/data/projects';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { ConsultationCta } from '@/components/sections/ConsultationCta';
import { StructuredAllocationTable } from '@/components/seo/StructuredAllocationTable';
import { DynamicYouTubeSlot } from '@/components/media/DynamicYouTubeSlot';
import { DynamicStatusTracker } from '@/components/status/DynamicStatusTracker';
import { Award, ShieldCheck, Building, Layers, HardHat } from 'lucide-react';

export const dynamic = 'force-dynamic';
import { Reveal } from '@/components/motion/Reveal';

export const metadata: Metadata = {
  title: 'Authorized Developer Partnerships | ABS Developers • Urban City Lahore • Etihad Town',
  description:
    'MBS Properties is an Authorized Partner of ABS Developers, Urban City Lahore, and Etihad Town — advising high-value investors and Overseas Pakistanis on premier residential, commercial, and master-planned developments.',
  keywords: [
    'ABS Developers Authorized Partner',
    'Urban City Lahore Authorized Partner',
    'Etihad Town Authorized Partner',
    'Burj Quaid ABS Developers',
    'Pearl One Courtyard Bahria Town',
    'Pearl One Tower Bahria Town',
    'Urban City Lahore Booking',
    'Etihad Town Raiwind Road',
  ],
  alternates: {
    canonical: 'https://www.mbsproperties.co/abs-developers',
  },
  openGraph: {
    title: 'Authorized Developer Partnerships | MBS Properties',
    description:
      'Official partner representation and vetted allocations for ABS Developers, Urban City Lahore, and Etihad Town.',
    url: 'https://www.mbsproperties.co/abs-developers',
    images: [{ url: '/hero/weather-sky.jpg', width: 1376, height: 768, alt: 'MBS Properties Authorized Developer Portfolios' }],
  },
};

export default function AuthorizedPartnersPage() {
  const absProjects = projects.filter((p) => p.developer === 'ABS Developers');
  const urbanProjects = projects.filter((p) => p.developer === 'Urban City Lahore');
  const etihadProjects = projects.filter((p) => p.developer === 'Etihad Town');

  const engineeringPillars = [
    {
      icon: HardHat,
      title: 'Structural Execution Velocity',
      desc: 'Rigorous vetting of concrete pouring pacing, contractor track records, and strict alignment with scheduled delivery covenants.',
    },
    {
      icon: Building,
      title: 'Architectural Excellence',
      desc: 'Iconic vertical high-rises and master-planned smart communities designed with international acoustic, thermal, and mechanical specifications.',
    },
    {
      icon: Layers,
      title: 'Prime Urban Growth Nodes',
      desc: 'Prime positions across Bahria Town, Kala Shah Kaku Motorway Corridor, and Main Raiwind Road with seamless arterial transit.',
    },
    {
      icon: ShieldCheck,
      title: 'Direct Developer Allocation',
      desc: 'As an Authorized Partner, MBS Properties ensures transparent computerized allotment processing under official price schedules with zero speculative markups.',
    },
  ];

  return (
    <>
      <PageHeader
        category="Strategic Alliances"
        title="Authorized Developer Partnerships"
        description="MBS Properties holds official authorization across three premier developers of Punjab: ABS Developers, Urban City Lahore, and Etihad Town. We represent high-value clients with direct developer covenants and verified on-ground due diligence."
        breadcrumbs={[{ label: 'Authorized Partners' }]}
      />

      {/* Triple Partnership Overview */}
      <section className="py-20 sm:py-28 bg-[#060F1A] text-white transition-colors border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C8A45D]/40 bg-[#C8A45D]/10 text-[#C8A45D] text-[10px] font-bold uppercase tracking-[0.24em] mb-4">
                <Award className="w-3.5 h-3.5" />
                <span>Three Institutional Authorizations</span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-[0.06em] text-white font-manrope">
                Direct Representation &amp; Verified Allocation
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-4 text-base text-white/70 font-light leading-relaxed">
                We represent investors with authentic developer pricing, direct computerized receipts, and milestone verification across Pakistan&apos;s most sought-after growth corridors.
              </p>
            </Reveal>
          </div>

          {/* 3 Developers Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* ABS Developers */}
            <Reveal delay={0.1}>
              <div className="p-8 bg-[#0B1F33] border border-[#C8A45D]/40 rounded-none shadow-xl flex flex-col justify-between h-full">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#C8A45D] block mb-2">
                    Skyscrapers &amp; Vertical Landmarks
                  </span>
                  <h3 className="text-2xl font-black uppercase text-white font-manrope">
                    ABS Developers
                  </h3>
                  <p className="text-xs text-white/60 font-light mt-2 leading-relaxed">
                    Pioneering high-density vertical architecture headlined by Burj Quaid (82-Storey Skyscraper) and the landmark Pearl One Series in Bahria Town Lahore.
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-white/80">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D]" />
                      <span>Burj Quaid (941 Ft Tallest Tower)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D]" />
                      <span>Pearl One Courtyard &amp; Pearl One Tower</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D]" />
                      <span>100% Shariah-Compliant Payment Plans</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10">
                  <span className="text-[11px] font-bold text-[#C8A45D] uppercase tracking-wider">
                    Authorized Partner • Direct Allotment
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Urban City Lahore */}
            <Reveal delay={0.2}>
              <div className="p-8 bg-[#0B1F33] border border-white/10 hover:border-[#C8A45D]/50 transition-colors rounded-none shadow-xl flex flex-col justify-between h-full">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#C8A45D] block mb-2">
                    Mega Smart City Infrastructure
                  </span>
                  <h3 className="text-2xl font-black uppercase text-white font-manrope">
                    Urban City Lahore
                  </h3>
                  <p className="text-xs text-white/60 font-light mt-2 leading-relaxed">
                    A multi-thousand-acre smart-planned community along Main GT Road and the M-2 / M-11 Motorway corridor, delivering high-growth master infrastructure.
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-white/80">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D]" />
                      <span>City Venture Commercial District</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D]" />
                      <span>3.5-Year Flexible Installment Architecture</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D]" />
                      <span>Smart Utilities &amp; Underground Grids</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10">
                  <span className="text-[11px] font-bold text-[#C8A45D] uppercase tracking-wider">
                    Authorized Partner • Direct Allotment
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Etihad Town */}
            <Reveal delay={0.3}>
              <div className="p-8 bg-[#0B1F33] border border-white/10 hover:border-[#C8A45D]/50 transition-colors rounded-none shadow-xl flex flex-col justify-between h-full">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#C8A45D] block mb-2">
                    LDA-Approved Luxury Living
                  </span>
                  <h3 className="text-2xl font-black uppercase text-white font-manrope">
                    Etihad Town
                  </h3>
                  <p className="text-xs text-white/60 font-light mt-2 leading-relaxed">
                    LDA-approved flagship development on Main Raiwind Road. Combining delivered executive residences, flourishing commercial boulevards, and immediate possession security.
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-white/80">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D]" />
                      <span>100% LDA-Sanctioned Master Layout</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D]" />
                      <span>Phase 5 Priority &amp; Phases 1, 2, 3, 4 Allocations</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C8A45D]" />
                      <span>Ready Possession &amp; Resale Conveyance</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10">
                  <span className="text-[11px] font-bold text-[#C8A45D] uppercase tracking-wider">
                    Authorized Partner • Direct Allotment
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Engineering & Governance Pillars */}
      <section className="py-20 sm:py-24 bg-[#07131F] text-white border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C8A45D] block mb-2">
              Fiduciary Hallmarks
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-[0.06em] text-white font-manrope">
              Why Investors Allocate Through MBS Properties
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {engineeringPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={0.1 * idx}>
                  <div className="h-full p-6 bg-[#0B1F33] border border-white/10 hover:border-[#C8A45D]/60 shadow-sm flex flex-col justify-between transition-colors">
                    <div>
                      <div className="w-10 h-10 rounded-full bg-[#C8A45D]/10 border border-[#C8A45D]/30 flex items-center justify-center text-[#C8A45D] mb-4">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-bold text-white uppercase tracking-wide">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-xs text-white/60 font-light leading-relaxed">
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

      {/* Complete Authorized Portfolios Section */}
      <section className="py-20 sm:py-28 bg-[#060F1A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Shariah-Compliant Flagship Specifications Table */}
          <div className="mb-16">
            <StructuredAllocationTable
              darkSurface={true}
              eyebrow="ABS Flagship Matrix"
              title="ABS Developers Portfolio — Heights, Unit Sizes &amp; Shariah Capital Structure"
              subtitle="Verified structural scale, residential/commercial unit dimensions, and delivery timelines represented by Authorized Partner MBS Properties."
              columns={['Flagship Project', 'Location', 'Architectural Scale & Units', 'Status & Timeline', 'Capital Architecture']}
              whatsappContext="ABS Developers Burj Quaid & Pearl One Payment Schedules"
              rows={[
                {
                  label: 'Burj Quaid',
                  highlight: true,
                  cells: [
                    'DHA City Karachi (Sector 3, M-9)',
                    '82 Storeys (941 ft) • 1 BHK (527–871 Sq.Ft), 2 BHK (1183–1747 Sq.Ft), Suites & Mall',
                    'Newly Launched • Target 2030',
                    '100% Shariah-Compliant / Riba-Free',
                  ],
                },
                {
                  label: 'Pearl One Courtyard',
                  highlight: true,
                  cells: [
                    'Bahria Town Lahore (Tipu Sultan Block)',
                    'T1 (G+25), T2 (45 Storeys), T3 (32 Storeys / 118m) • 1–3 Bed, Penthouses & G+5 Mall',
                    'Under Construction • Target 2027',
                    '100% Shariah-Compliant + Refund Covenant',
                  ],
                },
                {
                  label: 'Pearl One Tower',
                  cells: [
                    'Bahria Town Lahore (Iqbal Block)',
                    'Corporate Offices, Suites & Commercial High-Rise',
                    'Delivered (2024) • Possession Ready',
                    'Immediate Rental Yield & Conveyance',
                  ],
                },
              ]}
            />
          </div>
          
          {/* ABS Developers Section */}
          <div className="mb-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-4 border-b border-white/10">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C8A45D]">
                  Developer Showcase 01
                </span>
                <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-wide text-white mt-1">
                  ABS Developers Portfolio
                </h3>
              </div>
              <span className="text-xs text-[#C8A45D] font-mono uppercase tracking-wider">
                Authorized Partner
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {absProjects.map((project, idx) => (
                <ProjectCard key={project.id} project={project} priority={idx < 2} />
              ))}
            </div>

            <DynamicStatusTracker
              groupKey="abs-developers"
              darkSurface={true}
              eyebrow="ABS Developers Portfolio Tracker"
              heading="All ABS Developers Projects — Live Status"
              subtitle="Up-to-date construction, delivery, and booking status across every Shariah-compliant ABS Developers flagship project."
              className="mt-10"
            />
          </div>

          {/* Urban City Lahore Section */}
          <div className="mb-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-4 border-b border-white/10">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C8A45D]">
                  Developer Showcase 02
                </span>
                <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-wide text-white mt-1">
                  Urban City Lahore Portfolio
                </h3>
              </div>
              <span className="text-xs text-[#C8A45D] font-mono uppercase tracking-wider">
                Authorized Partner
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {urbanProjects.map((project, idx) => (
                <ProjectCard key={project.id} project={project} priority={idx === 0} />
              ))}
            </div>
          </div>

          {/* Etihad Town Section */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-4 border-b border-white/10">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C8A45D]">
                  Developer Showcase 03
                </span>
                <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-wide text-white mt-1">
                  Etihad Town Portfolio
                </h3>
              </div>
              <span className="text-xs text-[#C8A45D] font-mono uppercase tracking-wider">
                Authorized Partner
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {etihadProjects.map((project, idx) => (
                <ProjectCard key={project.id} project={project} priority={idx === 0} />
              ))}
            </div>
          </div>

          <DynamicYouTubeSlot
            darkSurface={true}
            slotKey="abs-developers"
            eyebrow="ABS Developers Official Video"
            heading="Burj Quaid & Pearl One Series Video Briefing"
            className="mt-16"
          />

        </div>
      </section>

      {/* Advisory Mandate CTA */}
      <ConsultationCta defaultProject="Authorized Developer Portfolios" />
    </>
  );
}
