import React from 'react';
import { PillarCard } from '../cards/PillarCard';
import { Reveal } from '../motion/Reveal';

export function TrustPillars() {
  return (
    <section className="py-20 sm:py-28 bg-ivory dark:bg-navy-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold">
              The MBS Governance Philosophy
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-navy dark:text-ivory font-manrope">
              Trust First. <br className="hidden sm:inline" />
              Investment Second. <br className="hidden sm:inline" />
              Growth Third.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">
              We reject the speculative hype typical of local real-estate brokerages. Our advisory thesis prioritizes title certainty and capital protection above speculative velocity.
            </p>
          </Reveal>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Reveal delay={0.1}>
            <PillarCard
              number="01"
              subtitle="The Non-Negotiable Baseline"
              title="Trust First"
              iconType="shield"
              description="Zero capital is committed without certified revenue record verification, clean municipal zoning, and independent legal audit."
              points={[
                'Direct municipal NOC & title deed verification',
                'Unencumbered land tenure audit prior to marketing',
                'Transparent transaction corridors via regulated banks',
                'Complete alignment of developer & investor interests',
              ]}
            />
          </Reveal>

          <Reveal delay={0.2}>
            <PillarCard
              number="02"
              subtitle="Analytical Capital Allocation"
              title="Investment Second"
              iconType="compass"
              description="We structure allocations based on developer execution capacity, structural engineering milestones, and demographic demand."
              points={[
                'Milestone-contingent construction oversight',
                'Stress-tested rental yield and tenant covenants',
                'Vetted allocations in benchmark developments (ABS)',
                'Diversification across commercial, retail, and living',
              ]}
            />
          </Reveal>

          <Reveal delay={0.3}>
            <PillarCard
              number="03"
              subtitle="Sustainable Capital Multiplication"
              title="Growth Third"
              iconType="trending"
              description="Long-term capital appreciation and liquidity preservation arise naturally from premier assets held through macroeconomic cycles."
              points={[
                'Hedge against currency devaluation and inflation',
                'Contractual rent indexation in grade-A commercial',
                'Planned exit liquidity and portfolio rebalancing',
                'Direct bank wire & RDA repatriation facilitation',
              ]}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
