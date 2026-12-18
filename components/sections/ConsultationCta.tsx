'use client';

import React from 'react';
import { ConsultationForm } from '../forms/ConsultationForm';
import { Reveal } from '../motion/Reveal';
import { ShieldCheck, Award, CheckCircle2 } from 'lucide-react';
import { contactDetails } from '@/data/navigation';

export function ConsultationCta({ defaultProject }: { defaultProject?: string }) {
  return (
    <section className="py-24 sm:py-32 bg-[#060F1A] text-white relative overflow-hidden border-t border-gold/30">
      {/* Background Architectural Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#C8A45D]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#0B1F33] rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 pt-2">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C8A45D]/40 bg-[#C8A45D]/10 text-[#C8A45D] text-[10px] font-bold uppercase tracking-[0.24em] mb-4">
                <Award className="w-3.5 h-3.5" />
                <span>Private Advisory Mandate</span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-[0.06em] text-white font-manrope leading-[1.1]">
                Your Next Property Decision Starts with{' '}
                <span className="text-[#C8A45D] font-serif italic font-normal">
                  Better Information.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-5 text-sm sm:text-base text-white/70 font-light leading-relaxed">
                Connect directly with our senior advisory desk in Lahore. Whether securing an allocation in Burj Quaid, Urban City Lahore, or Etihad Town, we provide institutional clarity at every milestone.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-8 p-6 bg-[#0B1F33]/80 border border-white/10 space-y-3 text-xs text-white/80">
                <p className="font-bold text-[#C8A45D] uppercase tracking-wider text-[11px] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C8A45D]" />
                  <span>The MBS Fiduciary Charter:</span>
                </p>
                <ul className="space-y-2 text-white/70 font-light">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C8A45D] shrink-0 mt-0.5" />
                    <span>Direct developer pricing &amp; official computerized payment schedules</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C8A45D] shrink-0 mt-0.5" />
                    <span>Authorized allocations in ABS Developers, Urban City &amp; Etihad Town</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C8A45D] shrink-0 mt-0.5" />
                    <span>Independent on-ground physical inspection &amp; title verification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C8A45D] shrink-0 mt-0.5" />
                    <span>Full Roshan Digital Account (RDA) &amp; overseas remittance escrow guidance</span>
                  </li>
                </ul>

                <div className="mt-4 pt-3 border-t border-white/10 text-[11px] text-white/50 space-y-0.5 font-mono">
                  <p>Company Line: {contactDetails.companyMobileDisplay}</p>
                  <p>Landline: {contactDetails.landlineDisplay}</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <Reveal delay={0.2}>
              <ConsultationForm defaultProject={defaultProject} />
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}
