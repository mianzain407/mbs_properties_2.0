import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, CheckCircle2, Shield, Award, Layers } from 'lucide-react';
import { Reveal } from '../motion/Reveal';

export function AbsSpotlight() {
  return (
    <section className="py-20 sm:py-28 bg-navy-950 text-ivory relative overflow-hidden">
      {/* Subtle architectural background pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#C8A45D_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Context & Editorial */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-gold/40 bg-gold/10 text-gold text-xs font-semibold uppercase tracking-[0.2em] mb-4">
                <Award className="w-3.5 h-3.5" />
                <span>Authorized Partner of ABS Developers</span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ivory font-manrope leading-tight">
                Benchmark High-Rise Engineering: <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-200 to-gold font-serif italic">
                  ABS Developers
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-4 text-sm sm:text-base text-white/70 font-light leading-relaxed">
                ABS Developers has emerged as one of Lahore&apos;s most disciplined vertical development organizations—renowned for uncompromising construction velocity, structural integrity, and institutional delivery standards across Bahria Town.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-6 space-y-3.5 text-xs sm:text-sm text-white/80">
                {/* Burj Quaid Milestone Banner */}
                <div className="p-3.5 rounded bg-gold/10 border border-gold/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold shrink-0">
                      ★
                    </div>
                    <div>
                      <p className="text-xs uppercase font-bold text-gold tracking-wider">
                        Newly Launched Landmark: Burj Quaid
                      </p>
                      <p className="text-xs text-white/75 font-light">
                        82 Storeys • 941 Feet • Officially Pakistan&apos;s Tallest Mega Skyscraper
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/projects/burj-quaid"
                    className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-gold text-navy-950 font-bold text-[11px] uppercase tracking-wider hover:bg-gold-400 transition-colors"
                  >
                    <span>View Skyscraper</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>
                    <strong>Authorized Advisory & Allocation:</strong> Access official inventory in Burj Quaid and the landmark <em>Pearl One</em> series (Pearl One Courtyard & Pearl One Tower) with zero speculative broker markups.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Shield className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>
                    <strong>Fiduciary On-Ground Verification:</strong> Our advisory team independently audits construction milestones, structural engineering certifications, and material procurement on-site.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Layers className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>
                    <strong>Turnkey Overseas Conveyance:</strong> Seamless digital documentation, title escrow guidance, and dedicated remittance tracing for overseas buyers.
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/projects/burj-quaid"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded bg-gold text-navy-950 text-xs font-bold uppercase tracking-wider hover:bg-gold-400 transition-colors shadow-md"
                >
                  <span>Explore Burj Quaid</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/abs-developers"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded border border-white/20 text-ivory text-xs font-semibold uppercase tracking-wider hover:border-gold hover:text-gold transition-colors"
                >
                  <span>ABS Developers Portfolio</span>
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Visual Composite */}
          <div className="lg:col-span-5">
            <Reveal delay={0.2} direction="left">
              <div className="relative rounded-sm overflow-hidden border border-gold/30 shadow-2xl bg-navy-900">
                <div className="relative aspect-[4/5]">
                  <Image
                    src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80"
                    alt="Pearl One Development by ABS Developers"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent" />

                  {/* Inset Badge */}
                  <div className="absolute bottom-6 left-6 right-6 p-4 rounded bg-navy-950/90 backdrop-blur-md border border-white/10">
                    <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-gold block">
                      Authorized Developer Portfolio
                    </span>
                    <p className="text-base font-bold text-ivory mt-0.5">
                      Pearl One Courtyard
                    </p>
                    <p className="text-xs text-white/60 mt-1">
                      G + 24 Storeys • Bahria Town Sector C Core
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
