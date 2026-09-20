'use client';

import React from 'react';
import { ConsultationForm } from '../forms/ConsultationForm';
import { Reveal } from '../motion/Reveal';

export function ConsultationCta({ defaultProject }: { defaultProject?: string }) {
  return (
    <section className="py-20 sm:py-28 bg-[#0B1F33] text-ivory relative overflow-hidden border-t border-gold/20">
      {/* Background Architectural Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-navy-800/40 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Editorial Column matching Section 8 */}
          <div className="lg:col-span-5 pt-4">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.24em] font-semibold text-gold block mb-3">
                PRIVATE ADVISORY MANDATE
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ivory font-manrope leading-tight">
                Your Next Property Decision Starts with{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-200 via-gold to-gold-400 font-serif italic font-normal">
                  Better Information.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-6 text-sm sm:text-base text-white/75 font-light leading-relaxed">
                Connect directly with our senior advisory desk in Lahore. Whether structuring an investment in Pearl One Courtyard or managing an overseas allocation from abroad, we provide fiduciary clarity at every step.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-8 p-5 rounded-sm bg-white/5 border border-white/10 space-y-2.5 text-xs text-white/80">
                <p className="font-semibold text-gold uppercase tracking-wider">
                  The MBS Commitment:
                </p>
                <ul className="space-y-1.5 list-disc list-inside text-white/70 font-light">
                  <li>Direct developer pricing & official payment schedules</li>
                  <li>Independent milestone audit & title clearance</li>
                  <li>Strict non-disclosure & fiduciary confidentiality</li>
                </ul>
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
