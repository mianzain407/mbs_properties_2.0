'use client';

import React from 'react';
import Link from 'next/link';
import { FileCheck2, HardHat, Landmark, LineChart, ArrowUpRight } from 'lucide-react';
import { Reveal } from '../motion/Reveal';

export function AdvisoryModel() {
  const steps = [
    {
      num: '01',
      icon: FileCheck2,
      title: 'Title & Municipal Sanction',
      subtitle: 'Zero Legal Ambiguity',
      desc: 'Rigorous examination of official land revenue records (Fard, Intiqal / Registry), building approvals (LDA, Bahria Town, Cantonment), and mortgage-free non-encumbrance verification.',
    },
    {
      num: '02',
      icon: HardHat,
      title: 'Engineering & Pacing Audit',
      subtitle: 'On-Ground Milestone Tracking',
      desc: 'Physical on-site milestone inspections and structural engineering audits, ensuring the developer’s actual concrete pouring velocity matches strict contractual timelines.',
    },
    {
      num: '03',
      icon: Landmark,
      title: 'Banking & Escrow Corridors',
      subtitle: '100% Documented Remittance',
      desc: 'Facilitation for direct developer banking wires, official developer accounts, and State Bank / Roshan Digital Account (RDA) compliance for global repatriation.',
    },
    {
      num: '04',
      icon: LineChart,
      title: 'Asset Yield & Capital Exit',
      subtitle: 'Defensive Wealth Stewardship',
      desc: 'Post-handover corporate leasing, high-density tenant vetting, inflation-hedged annual escalations, and strategic secondary portfolio liquidation advisory.',
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#060F1A] text-white relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-3xl">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C8A45D] block mb-3">
                Institutional Due Diligence
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-[0.06em] text-white font-manrope leading-tight">
                How We Protect <br />
                <span className="text-[#C8A45D] font-serif italic font-normal">
                  Your Capital
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-4 text-base text-white/70 font-light leading-relaxed">
                Every project represented across ABS Developers, Urban City Lahore, and Etihad Town must satisfy our uncompromising four-stage fiduciary filter before private allocation.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.3}>
            <Link
              href="/investment"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C8A45D] hover:text-white transition-colors py-3 px-5 border border-[#C8A45D]/40 hover:border-[#C8A45D]"
            >
              <span>Our Investment Thesis</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>

        {/* 4 Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.num} delay={0.1 * idx}>
                <div className="h-full p-7 bg-[#0B1F33]/80 border border-white/10 hover:border-[#C8A45D]/70 transition-all duration-300 flex flex-col justify-between group shadow-lg">
                  <div>
                    <div className="flex items-center justify-between pb-5 border-b border-white/10">
                      <span className="text-3xl font-serif font-bold text-[#C8A45D]/40 group-hover:text-[#C8A45D] transition-colors">
                        {step.num}
                      </span>
                      <div className="w-10 h-10 rounded-full bg-[#C8A45D]/10 border border-[#C8A45D]/30 flex items-center justify-center text-[#C8A45D]">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#C8A45D] mt-5 block">
                      {step.subtitle}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1 uppercase tracking-wide font-manrope">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-xs sm:text-[13px] text-white/65 leading-relaxed font-light">
                      {step.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-1.5 text-[10px] text-white/40 uppercase tracking-widest">
                    <span>Fiduciary Standard</span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
