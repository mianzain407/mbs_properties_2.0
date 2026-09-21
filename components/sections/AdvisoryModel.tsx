import React from 'react';
import { FileCheck2, HardHat, Landmark, LineChart } from 'lucide-react';
import { Reveal } from '../motion/Reveal';

export function AdvisoryModel() {
  const steps = [
    {
      num: '01',
      icon: FileCheck2,
      title: 'Land Title & Municipal Approvals',
      subtitle: 'Zero Legal Risk',
      desc: 'Direct examination of official land revenue records (Fard, Intiqal / Registry), building approvals (LDA, Cantonment, Bahria Town), and mortgage-free non-encumbrance certificates.',
    },
    {
      num: '02',
      icon: HardHat,
      title: 'Engineering & Construction Velocity',
      subtitle: 'On-Time Delivery Audit',
      desc: 'Physical on-site milestone inspections and structural engineering reviews, ensuring the developer’s actual construction pacing strictly matches contractual timelines.',
    },
    {
      num: '03',
      icon: Landmark,
      title: 'Secure Banking & Direct Wire Transfers',
      subtitle: '100% Documented Channels',
      desc: 'Full facilitation for direct bank wire transfers, official developer escrow accounts, and Roshan Digital Accounts (RDA)—guaranteeing 100% documented capital and seamless legal repatriation back abroad.',
    },
    {
      num: '04',
      icon: LineChart,
      title: 'Asset Management & Rental Yields',
      subtitle: 'Long-Term Wealth Protection',
      desc: 'End-to-end post-handover leasing advisory, corporate tenant vetting, multi-year lease contracts with annual rent escalations, and portfolio liquidity management.',
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-ivory dark:bg-navy-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold">
              Investment Protection Framework
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-navy dark:text-ivory font-manrope">
              Our 4-Stage Investment Safety Filter
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">
              Every property represented by MBS Properties undergoes a rigorous four-stage verification filter designed to protect domestic and overseas capital.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.num} delay={0.1 * idx}>
                <div className="h-full p-6 rounded-sm bg-white dark:bg-navy-900 border border-black/8 dark:border-white/10 hover:border-gold/40 transition-all flex flex-col justify-between shadow-sm">
                  <div>
                    <div className="flex items-center justify-between pb-4 border-b border-black/5 dark:border-white/5">
                      <span className="text-2xl font-light text-gold font-serif">
                        {step.num}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.16em] font-semibold text-gold mt-4 block">
                      {step.subtitle}
                    </span>
                    <h3 className="text-base font-bold text-navy dark:text-ivory mt-1">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed font-light">
                      {step.desc}
                    </p>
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
