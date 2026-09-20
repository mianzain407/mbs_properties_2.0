import React from 'react';
import { FileCheck2, HardHat, Landmark, LineChart } from 'lucide-react';
import { Reveal } from '../motion/Reveal';

export function AdvisoryModel() {
  const steps = [
    {
      num: '01',
      icon: FileCheck2,
      title: 'Title & Municipal Due Diligence',
      subtitle: 'Zero Legal Ambiguity',
      desc: 'Direct examination of revenue records (Fard, Intiqal), LDA / Cantonment / Bahria building sanction approvals, and mortgage encumbrance certificates.',
    },
    {
      num: '02',
      icon: HardHat,
      title: 'Engineering & Velocity Audits',
      subtitle: 'Physical Reality Check',
      desc: 'Structural engineering peer review and physical milestone inspections on-site, ensuring developer construction pacing matches contractual schedules.',
    },
    {
      num: '03',
      icon: Landmark,
      title: 'SBP & RDA Repatriation Architecture',
      subtitle: 'Sovereign Compliance',
      desc: 'Structuring capital inflows through Roshan Digital Account or certified State Bank banking rails, guaranteeing clean future capital repatriation upon exit.',
    },
    {
      num: '04',
      icon: LineChart,
      title: 'Asset Management & Yield Governance',
      subtitle: 'Long-Term Preservation',
      desc: 'Post-handover tenant covenant vetting, corporate lease negotiations with multi-year rent escalations, and portfolio liquidity management.',
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-ivory dark:bg-navy-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold">
              Fiduciary Framework
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-navy dark:text-ivory font-manrope">
              Institutional Due Diligence Lifecycle
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">
              Every investment represented by MBS Properties undergoes a structured four-stage governance filter designed to protect domestic and overseas capital.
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
