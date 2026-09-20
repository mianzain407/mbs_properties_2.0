import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/hero/PageHeader';
import { MapPin, Building, Navigation, CreditCard, BarChart2, TrendingUp, MessageSquare, ArrowDown } from 'lucide-react';
import { contactDetails } from '@/data/navigation';
import { Reveal } from '@/components/motion/Reveal';

export const metadata: Metadata = {
  title: 'Investment Advisory Framework & Methodology',
  description:
    'A rigorous, fiduciary approach to evaluating real estate investment opportunities in Pakistan. Six-point capital allocation framework and lifecycle risk mitigation by MBS Properties.',
  keywords: [
    'Real Estate Investment Methodology Pakistan',
    'Fiduciary Property Evaluation Lahore',
    'Capital Protection Real Estate',
    'ABS Developers Investment Analysis',
    'Commercial Yield Analysis Pakistan',
  ],
  alternates: {
    canonical: 'https://www.mbsproperties.co/investment',
  },
  openGraph: {
    title: 'Investment Advisory Framework | MBS Properties',
    description:
      'Evaluate property opportunities with institutional clarity, structural due diligence, and capital preservation modeling.',
    url: 'https://www.mbsproperties.co/investment',
    images: [{ url: '/hero/weather-sky.jpg', width: 1376, height: 768, alt: 'MBS Properties Investment Framework' }],
  },
};

export default function InvestmentPage() {
  const framework = [
    {
      num: '01',
      title: 'Prime Location',
      icon: MapPin,
      desc: 'Assessing master development zoning, land tenure security, surrounding urban growth nodes, and infrastructure maturity.',
    },
    {
      num: '02',
      title: 'Developer Benchmarking',
      icon: Building,
      desc: 'Benchmarking developer track records, construction velocity, structural engineering standards, and mechanical infrastructure.',
    },
    {
      num: '03',
      title: 'Transit & Accessibility',
      icon: Navigation,
      desc: 'Evaluating commuter transit integration, arterial ring road connectivity, and immediate proximity to essential civic amenities.',
    },
    {
      num: '04',
      title: 'Payment Structure',
      icon: CreditCard,
      desc: 'Auditing milestone-contingent installment schedules, booking security, and alignment with investor cashflow horizons.',
    },
    {
      num: '05',
      title: 'Market Dynamics',
      icon: BarChart2,
      desc: 'Analyzing supply-demand dynamics in the catchment area, grade-A commercial occupancy, and expatriate rental patterns.',
    },
    {
      num: '06',
      title: 'Long-Term Potential',
      icon: TrendingUp,
      desc: 'Evaluating capital preservation against inflation and currency fluctuation without relying on speculative short-term promises.',
    },
  ];

  const processSteps = [
    { step: '01', name: 'Discover', desc: 'Identify verified property opportunities matching your capital profile.' },
    { step: '02', name: 'Understand', desc: 'Examine detailed architectural specifications, payment structures, and legal status.' },
    { step: '03', name: 'Evaluate', desc: 'Independent on-site review of construction pacing, title clearance, and developer covenants.' },
    { step: '04', name: 'Advise', desc: 'Receive unbiased fiduciary guidance tailored to long-term wealth preservation.' },
    { step: '05', name: 'Decide', desc: 'Execute official developer allotment with direct documentation and conveyance escrow.' },
  ];

  return (
    <>
      <PageHeader
        category="Investment Advisory"
        title="Investment with Clarity"
        description="A more informed approach to evaluating property opportunities. We replace speculative promises with rigorous due diligence, developer benchmarking, and structured analysis."
        breadcrumbs={[{ label: 'Investment' }]}
      />

      {/* 6-Point Investment Framework */}
      <section className="py-20 sm:py-28 bg-ivory dark:bg-[#071522] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.24em] font-semibold text-gold block mb-2">
                EVALUATION METHODOLOGY
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy dark:text-ivory font-manrope">
                The 6-Point Investment Framework
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">
                Every project represented by MBS Properties is screened through six fundamental criteria before being presented to clients.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {framework.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.num} delay={0.08 * idx}>
                  <div className="h-full p-8 rounded-sm bg-white dark:bg-[#0B1F33] border border-black/8 dark:border-white/10 shadow-sm hover:border-gold/50 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between pb-6 border-b border-black/5 dark:border-white/5">
                        <span className="text-2xl sm:text-3xl font-light text-gold font-serif">
                          {item.num}
                        </span>
                        <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>

                      <h3 className="mt-6 text-xl font-bold tracking-tight text-navy dark:text-ivory">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-light">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5-Stage Investment Process: DISCOVER ↓ UNDERSTAND ↓ EVALUATE ↓ ADVISE ↓ DECIDE */}
      <section className="py-20 sm:py-24 bg-neutral-50 dark:bg-[#0B1F33] transition-colors border-y border-black/5 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.24em] font-semibold text-gold block mb-2">
                STRUCTURED WORKFLOW
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy dark:text-ivory font-manrope">
                The Investment Process
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">
                From initial inquiry to post-allotment support, our disciplined pathway ensures total clarity.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
            {processSteps.map((step, idx) => (
              <Reveal key={step.name} delay={0.1 * idx}>
                <div className="p-6 rounded-sm bg-white dark:bg-[#071522] border border-black/8 dark:border-white/10 shadow-sm flex flex-col justify-between h-full">
                  <div>
                    <span className="text-xs font-mono font-bold text-gold">{step.step}</span>
                    <h3 className="mt-3 text-base font-bold text-navy dark:text-ivory uppercase tracking-wider">
                      {step.name}
                    </h3>
                    <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  {idx < processSteps.length - 1 && (
                    <div className="mt-4 pt-3 border-t border-black/5 dark:border-white/5 flex justify-end text-gold/60 md:hidden">
                      <ArrowDown className="w-4 h-4" />
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* End CTA: HAVE AN OPPORTUNITY IN MIND? -> SPEAK TO AN ADVISOR */}
      <section className="py-20 sm:py-28 bg-[#0B1F33] text-ivory text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ivory font-manrope uppercase leading-tight">
            HAVE AN OPPORTUNITY <br />
            IN MIND?
          </h2>

          <p className="mt-4 text-sm sm:text-base text-white/75 max-w-xl mx-auto font-light leading-relaxed">
            Discuss your property objectives with {contactDetails.founderAndCeo} and our Lahore advisory team.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`https://wa.me/${contactDetails.whatsappNumber}?text=Hello%20MBS%20Properties,%20I%20have%20an%20investment%20opportunity%20in%20mind%20and%20would%20like%20to%20consult.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded bg-gold text-navy-950 text-xs font-bold uppercase tracking-[0.14em] hover:bg-gold-400 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Speak to an Advisor</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
