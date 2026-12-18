import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHeader } from '@/components/hero/PageHeader';
import { CheckCircle2, MessageSquare, ArrowUpRight, ChevronRight } from 'lucide-react';
import { contactDetails, legalCredentials } from '@/data/navigation';
import { Reveal } from '@/components/motion/Reveal';
import { DynamicYouTubeSlot } from '@/components/media/DynamicYouTubeSlot';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'About the Firm | Leadership, Governance & Philosophy',
  description:
    'Learn about MBS Properties: an institutional real estate advisory firm in Lahore, Pakistan, led by Founder & CEO Zulnurain Mustafa (Member, Lahore Chamber of Commerce & Industry; Member, Pakistan Youth Parliament) and Partner & Co-Founder Mian Qasim. Authorized Partner of ABS Developers, Urban City Lahore, and Etihad Town.',
  keywords: [
    'About MBS Properties',
    'Zulnurain Mustafa Founder MBS',
    'Zulnurain Mustafa Lahore Chamber of Commerce',
    'Mian Qasim Partner MBS',
    'MBS Properties Leadership',
    'ABS Developers Authorized Partner Lahore',
    'Fiduciary Real Estate Philosophy',
  ],
  alternates: {
    canonical: 'https://www.mbsproperties.co/about',
  },
  openGraph: {
    title: 'About the Firm | MBS Properties Leadership & Governance',
    description:
      'Led by Founder & CEO Zulnurain Mustafa and Partner & Co-Founder Mian Qasim, MBS Properties represents institutional integrity in Pakistan real estate.',
    url: 'https://www.mbsproperties.co/about',
    images: [{ url: '/hero/weather-sky.jpg', width: 1376, height: 768, alt: 'About MBS Properties' }],
  },
};

export default function AboutPage() {
  const philosophies = [
    { title: 'Trust', desc: 'Every engagement begins with uncompromised integrity, clear title verification and verified developer track records.' },
    { title: 'Transparency', desc: 'Zero hidden clauses or inflated figures. Direct access to official payment schedules and documented permissions.' },
    { title: 'Professionalism', desc: 'Institutional standards modeled on international private client advisory offices in London, Zurich and Dubai.' },
    { title: 'Long-Term Relationships', desc: 'We measure success through enduring client stewardship across generations, not one-off commissions.' },
  ];

  const whatWeDo = [
    { title: 'Real Estate', desc: 'Curated selection of high-value vertical communities and commercial hubs in prime urban growth nodes.' },
    { title: 'Investment', desc: 'Disciplined capital allocation models designed to preserve purchasing power against currency devaluation.' },
    { title: 'Advisory', desc: 'Fiduciary representation, legal title due diligence, SBP/RDA remittance structuring, and portfolio management.' },
  ];

  const howWeWork = [
    { step: '01', title: 'Understand', desc: 'Deep intake of your capital profile, liquidity objectives, and family office horizons.' },
    { step: '02', title: 'Evaluate', desc: 'Exhaustive title, municipal sanction, and structural engineering on-site audit.' },
    { step: '03', title: 'Advise', desc: 'Transparent recommendation of suitable units and official developer installment plans.' },
    { step: '04', title: 'Execute', desc: 'Direct allotment coordination with official developer receipts and conveyance escrow.' },
    { step: '05', title: 'Support', desc: 'Milestone tracking, on-ground inspections, and lifecycle tenanting coordination.' },
  ];

  return (
    <>
      <PageHeader
        category="About MBS Properties"
        title="Property Decisions Deserve Clarity."
        description="MBS Properties is an institutional real estate and investment advisory firm in Lahore, Pakistan, advising high-value investors and Overseas Pakistanis with fiduciary precision."
        breadcrumbs={[{ label: 'About the Firm' }]}
      />

      {/* 01 — OUR PHILOSOPHY */}
      <section className="py-20 sm:py-28 bg-ivory dark:bg-[#071522] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <Reveal>
              <span className="text-xs tracking-wider font-semibold text-gold block mb-2">
                01 — Our Philosophy
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy dark:text-ivory font-manrope">
                Built on Principles, Not Promises.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">
                We believe property investment in Pakistan deserves the same fiduciary rigor, factual transparency, and legal clarity expected in global financial centers.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {philosophies.map((item, idx) => (
              <Reveal key={item.title} delay={0.08 * idx}>
                <div className="h-full p-6 rounded-sm bg-white dark:bg-[#0B1F33] border border-black/8 dark:border-white/10 shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-sm font-mono font-extrabold text-gold px-2 py-0.5 rounded bg-gold/10 inline-block">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-3 text-lg font-bold text-navy dark:text-ivory">{item.title}</h3>
                    <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 02 — WHAT WE DO */}
      <section className="py-20 sm:py-24 bg-neutral-50 dark:bg-[#0B1F33] transition-colors border-y border-black/5 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <Reveal>
              <span className="text-xs tracking-wider font-semibold text-gold block mb-2">
                02 — What We Do
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy dark:text-ivory font-manrope">
                Real Estate. Investment. Advisory.
              </h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whatWeDo.map((item, idx) => (
              <Reveal key={item.title} delay={0.1 * idx}>
                <div className="p-8 rounded-sm bg-white dark:bg-[#071522] border border-black/8 dark:border-white/10 shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold font-bold text-xs mb-4">
                    {item.title[0]}
                  </div>
                  <h3 className="text-xl font-bold text-navy dark:text-ivory">{item.title}</h3>
                  <p className="mt-3 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 — HOW WE WORK */}
      <section className="py-20 sm:py-28 bg-ivory dark:bg-[#071522] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <Reveal>
              <span className="text-xs tracking-wider font-semibold text-gold block mb-2">
                03 — How We Work
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy dark:text-ivory font-manrope">
                The 5-Stage Advisory Discipline
              </h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {howWeWork.map((step, idx) => (
              <div
                key={step.step}
                className="relative group p-5 rounded-sm bg-white dark:bg-[#0B1F33] border border-black/8 dark:border-white/10 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl sm:text-3xl font-serif font-bold text-gold">{step.step}</span>
                    <span className="text-[11px] font-mono text-neutral-400 dark:text-neutral-500 font-medium">Stage 0{idx + 1}</span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-navy dark:text-ivory">{step.title}</h3>
                  <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">{step.desc}</p>
                </div>

                {/* Sequential Visual Connector */}
                {idx < howWeWork.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex items-center justify-center absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-white dark:bg-[#071522] border border-gold/40 shadow-xs text-gold"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — OUR APPROACH */}
      <section className="py-20 sm:py-24 bg-neutral-50 dark:bg-[#0B1F33] transition-colors border-y border-black/5 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <Reveal>
                <span className="text-xs tracking-wider font-semibold text-gold block mb-2">
                  04 — Our Approach
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy dark:text-ivory font-manrope">
                  Informed Decision Making Rather Than Transaction Pushing.
                </h2>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-6 space-y-4 text-sm text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">
                  <p>
                    Typical property brokers operate under sales quotas, pushing whatever inventory offers the highest developer commission.
                  </p>
                  <p>
                    MBS Properties operates under an advisory framework. If an opportunity fails our title review, construction velocity benchmark or payment schedule audit, we do not represent it.
                  </p>
                  <p>
                    Our role is to protect your capital and guide you toward verified, high-value developments that support your long-term wealth goals.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <div className="p-8 rounded-sm bg-white dark:bg-[#071522] border-2 border-gold shadow-lg">
                <span className="text-xs tracking-wider text-gold font-semibold block mb-2">Fiduciary Charter</span>
                <h3 className="text-xl font-bold text-navy dark:text-ivory mb-4">The MBS Client Promise</h3>
                <ul className="space-y-3 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span>Zero fictitious discounts or inflated pricing claims</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span>Independent on-site inspection of construction velocity</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span>Direct developer allocation with official payment schedules</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span>Roshan Digital Account (RDA) & State Bank remittance support</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 — LEADERSHIP & PARTNERS */}
      <section className="py-20 sm:py-28 bg-ivory dark:bg-[#071522] transition-colors">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs tracking-wider font-semibold text-gold block mb-4 uppercase">
              05 — Executive Leadership & Partners
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy dark:text-ivory font-manrope">
              Guiding Capital with Fiduciary Integrity
            </h2>
            <blockquote className="mt-6 text-lg sm:text-xl font-serif italic text-navy dark:text-ivory leading-relaxed">
              &ldquo;MBS Properties was built around a simple belief: property investment deserves clarity, professionalism and institutional trust.&rdquo;
            </blockquote>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Zulnurain Mustafa — Founder & CEO */}
            <div className="p-8 rounded-sm bg-white dark:bg-navy-900 border border-black/8 dark:border-white/10 shadow-sm text-center sm:text-left flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold block mb-2">
                  Founder & CEO
                </span>
                <h3 className="text-2xl font-bold text-navy dark:text-ivory font-manrope">
                  {contactDetails.founderAndCeo}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 mb-4">
                  MBS Properties • Lahore, Pakistan
                </p>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">
                  Headquartered in Lahore, Zulnurain Mustafa (Member, Lahore Chamber of Commerce & Industry) oversees strategic investment mandates across landmark ABS Developers portfolios, wealth preservation, commercial acquisitions, and Overseas Pakistani capital advisory.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-black/5 dark:border-white/10 flex flex-wrap items-center gap-2.5 text-xs">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-gold/15 border border-gold/40 text-gold-700 dark:text-gold font-bold text-[10px] tracking-wide uppercase">
                  Member, Lahore Chamber of Commerce
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-black/5 dark:bg-white/10 text-neutral-600 dark:text-neutral-300 font-semibold text-[10px] tracking-wide uppercase">
                  Member, Pakistan Youth Parliament
                </span>
                <a
                  href={`https://wa.me/${contactDetails.companyWhatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-600 dark:text-emerald-400 font-medium hover:underline text-xs"
                >
                  WhatsApp Direct →
                </a>
              </div>
            </div>

            {/* Mian Qasim — Partner & Co-Founder */}
            <div className="p-8 rounded-sm bg-white dark:bg-navy-900 border border-black/8 dark:border-white/10 shadow-sm text-center sm:text-left flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold block mb-2">
                  Partner & Co-Founder
                </span>
                <h3 className="text-2xl font-bold text-navy dark:text-ivory font-manrope">
                  {contactDetails.partnerName}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 mb-4">
                  MBS Properties • Commercial & Growth Mandates
                </p>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">
                  Mian Qasim steers strategic partnerships, corporate acquisitions, and high-density project advisory, ensuring direct developer allotment covenants and seamless transaction execution.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-black/5 dark:border-white/10 flex flex-wrap items-center gap-3 text-xs">
                <a
                  href={`tel:${contactDetails.partnerPhonePrimary}`}
                  className="font-mono font-semibold text-navy dark:text-ivory hover:text-gold transition-colors"
                >
                  {contactDetails.partnerPhoneDisplay}
                </a>
                <span className="text-neutral-300 dark:text-white/20">•</span>
                <a
                  href={`https://wa.me/${contactDetails.partnerWhatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-600 dark:text-emerald-400 font-medium hover:underline"
                >
                  WhatsApp Direct →
                </a>
              </div>
            </div>
          </div>

          {/* Registered Corporate Credentials Banner */}
          <div className="mt-8 max-w-4xl mx-auto p-6 rounded-sm bg-white dark:bg-navy-900 border border-gold/40 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs space-y-1">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
                Statutory Registration &amp; Compliance
              </p>
              <p className="font-bold text-navy dark:text-ivory text-sm">
                {legalCredentials.legalEntityName}
              </p>
              <p className="text-neutral-600 dark:text-neutral-300">
                SECP CUIN: <strong className="font-mono">{legalCredentials.secpCuin}</strong> ({legalCredentials.incorporationDateDisplay}) &bull; FBR NTN &amp; DNFBP Broker Reg #: <strong className="font-mono">{legalCredentials.fbrNtn}</strong>
              </p>
            </div>
            <Link
              href="/credentials"
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded bg-gold text-navy-950 text-xs font-bold uppercase tracking-wider hover:bg-gold-400 transition-colors"
            >
              <span>Verify Legal Credentials</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 06 — ABS DEVELOPERS PARTNERSHIP */}
      <section className="py-20 sm:py-24 bg-neutral-50 dark:bg-[#0B1F33] transition-colors border-y border-black/5 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="text-xs tracking-wider font-semibold text-gold block mb-2">
                06 — Strategic Collaboration
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy dark:text-ivory font-manrope">
                Authorized Partner of 3 Premier Developers
              </h2>
              <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">
                MBS Properties is an Authorized Channel Partner of ABS Developers, Urban City Lahore, and Etihad Town — helping clients assess development track records, locations, payment structures and investment suitability across all three portfolios.
              </p>
              <div className="mt-5 p-4 rounded bg-black/5 dark:bg-white/5 border border-gold/20">
                <p className="text-xs uppercase tracking-wider font-semibold text-gold mb-2">
                  Authorized Partner:
                </p>
                <ul className="space-y-1.5 text-xs text-neutral-700 dark:text-neutral-200">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                    <span className="font-medium">ABS Developers</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                    <span className="font-medium">Urban City Lahore</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 shadow-[0_0_6px_rgba(200,164,93,0.8)]" />
                    <span className="font-medium">Etihad Town</span>
                  </li>
                </ul>
              </div>
              <div className="mt-8">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded bg-gold text-navy-950 text-xs font-bold uppercase tracking-wider hover:bg-gold-400 transition-colors shadow-sm"
                >
                  <span>Explore Authorized Portfolios</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] rounded-sm overflow-hidden border border-black/10 dark:border-white/10 shadow-lg bg-navy-950">
                <Image
                  src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80"
                  alt="ABS Developers High-Rise"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <DynamicYouTubeSlot
        slotKey="world-of-mbs"
        eyebrow="World of MBS Official Video"
        heading="Inside World of MBS Properties — Vision, Trust & Advisory"
        sectionClassName="py-14 bg-ivory dark:bg-[#071522] transition-colors"
      />

      {/* End CTA: Make Your Next Property Decision With Better Information */}
      <section className="py-20 sm:py-28 bg-[#0B1F33] text-ivory text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ivory font-manrope leading-snug sm:leading-[1.2] max-w-2xl mx-auto">
            Make Your Next Property Decision With Better Information.
          </h2>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`https://wa.me/${contactDetails.whatsappNumber}?text=Hello%20MBS%20Properties,%20I%20would%20like%20to%20speak%20with%20an%20investment%20advisor.`}
              target="_blank"
              rel="noopener noreferrer"
              className="h-12 px-7 inline-flex items-center justify-center gap-2 rounded bg-gold text-navy-950 text-xs font-bold uppercase tracking-wider hover:bg-gold-400 transition-colors shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Speak to an Advisor</span>
            </a>

            <Link
              href="/projects"
              className="h-12 px-7 inline-flex items-center justify-center gap-2 rounded border border-white/30 bg-white/5 text-ivory text-xs font-bold uppercase tracking-wider hover:bg-white/10 hover:border-gold hover:text-gold transition-colors shadow-sm"
            >
              <span>Explore Opportunities</span>
              <ArrowUpRight className="w-4 h-4 text-gold" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
