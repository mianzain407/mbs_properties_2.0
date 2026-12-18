import React from 'react';
import { Reveal } from '../motion/Reveal';

const pillars = [
  {
    number: '01',
    subtitle: 'The Non-Negotiable Baseline',
    title: 'Trust First',
    description:
      'Zero capital is committed without certified revenue record verification, clean municipal zoning, and independent legal audit.',
    points: [
      'Direct municipal NOC & title deed verification',
      'Unencumbered land tenure audit prior to marketing',
      'Transparent transaction corridors via regulated banks',
      'Complete alignment of developer & investor interests',
    ],
  },
  {
    number: '02',
    subtitle: 'Analytical Capital Allocation',
    title: 'Investment Second',
    description:
      'We structure allocations based on developer execution capacity, structural engineering milestones, and demographic demand.',
    points: [
      'Milestone-contingent construction oversight',
      'Stress-tested rental yield and tenant covenants',
      'Vetted allocations in benchmark developments (ABS)',
      'Diversification across commercial, retail, and living',
    ],
  },
  {
    number: '03',
    subtitle: 'Sustainable Capital Multiplication',
    title: 'Growth Third',
    description:
      'Long-term capital appreciation and liquidity preservation arise naturally from premier assets held through macroeconomic cycles.',
    points: [
      'Hedge against currency devaluation and inflation',
      'Contractual rent indexation in grade-A commercial',
      'Planned exit liquidity and portfolio rebalancing',
      'Direct bank wire & RDA repatriation facilitation',
    ],
  },
];

const stats = [
  '3 Authorized Partners',
  '7+ Premium Projects',
  'Lahore HQ',
  '100% Shariah-Compliant',
];

export function TrustPillars() {
  return (
    <section className="py-20 sm:py-28 bg-[#07131F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold">
              The MBS Advantage
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white font-manrope">
              Three Pillars of{' '}
              <span className="font-serif italic font-normal text-gold">
                Institutional Excellence
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 text-base sm:text-lg text-white/60 font-light leading-relaxed">
              We reject the speculative hype typical of local real-estate brokerages. Our advisory thesis prioritizes title certainty and capital protection above speculative velocity.
            </p>
          </Reveal>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => (
            <Reveal key={pillar.number} delay={0.1 * (idx + 1)}>
              <div className="group relative p-8 bg-[#0B1F33] border-l-4 border-gold/40 hover:border-gold/80 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                {/* Number */}
                <span className="text-5xl font-bold text-gold/20 group-hover:text-gold/40 font-serif transition-colors duration-300 leading-none mb-6">
                  {pillar.number}
                </span>

                {/* Subtitle + Title */}
                <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-gold">
                  {pillar.subtitle}
                </span>
                <h3 className="mt-1 text-xl font-bold text-white mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-white/70 font-light leading-relaxed mb-6">
                  {pillar.description}
                </p>

                {/* Points */}
                <div className="mt-auto space-y-2.5 pt-6 border-t border-white/5">
                  {pillar.points.map((pt, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-white/60">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-1.5" />
                      <span className="leading-snug">{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Stats Bar */}
        <Reveal delay={0.4}>
          <div className="mt-16 border-t border-gold/20 pt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-0">
            {stats.map((stat, idx) => (
              <React.Fragment key={stat}>
                <span className="text-xs uppercase tracking-[0.15em] font-semibold text-white/70 px-6 text-center">
                  {stat}
                </span>
                {idx < stats.length - 1 && (
                  <span className="hidden sm:block w-px h-4 bg-gold/40" />
                )}
              </React.Fragment>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
