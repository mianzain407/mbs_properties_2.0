import React from 'react';
import { ProjectPaymentPlan } from '@/types';
import { ShieldCheck, Calendar, CreditCard, Sparkles, FileText, CheckCircle2 } from 'lucide-react';

interface ProjectPaymentPlanViewProps {
  paymentPlan?: ProjectPaymentPlan;
  projectTitle: string;
}

export function ProjectPaymentPlanView({ paymentPlan, projectTitle }: ProjectPaymentPlanViewProps) {
  if (!paymentPlan) return null;

  return (
    <div className="bg-white dark:bg-[#081726] rounded-sm p-6 sm:p-8 border border-gold/30 shadow-md">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-black/8 dark:border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-gold/15 text-gold text-[10px] font-bold uppercase tracking-wider border border-gold/30">
              <CreditCard className="w-3 h-3 text-gold" />
              Official Developer Terms
            </span>
            {paymentPlan.shariahCompliant && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-semibold uppercase tracking-wider border border-emerald-500/20">
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                100% Shariah Compliant
              </span>
            )}
          </div>

          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-navy dark:text-ivory font-manrope mt-2">
            Payment Architecture & Installments
          </h3>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 font-light">
            Verified official ABS Developers financing terms for {projectTitle}.
          </p>
        </div>

        <div className="text-right hidden sm:block">
          <span className="text-[10px] uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
            Structure
          </span>
          <p className="text-xs font-bold text-navy dark:text-gold uppercase tracking-wider">
            {paymentPlan.structure}
          </p>
        </div>
      </div>

      {/* Key Metric Highlights Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-b border-black/8 dark:border-white/10">
        <div className="p-3.5 rounded bg-neutral-50 dark:bg-navy-950/60 border border-black/5 dark:border-white/5">
          <div className="flex items-center gap-1.5 text-gold text-xs font-semibold mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Down Payment</span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-navy dark:text-ivory">
            {paymentPlan.downPaymentText}
          </p>
        </div>

        <div className="p-3.5 rounded bg-neutral-50 dark:bg-navy-950/60 border border-black/5 dark:border-white/5">
          <div className="flex items-center gap-1.5 text-gold text-xs font-semibold mb-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>Duration</span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-navy dark:text-ivory">
            {paymentPlan.installmentDuration}
          </p>
        </div>

        <div className="p-3.5 rounded bg-neutral-50 dark:bg-navy-950/60 border border-black/5 dark:border-white/5">
          <div className="flex items-center gap-1.5 text-gold text-xs font-semibold mb-1">
            <CreditCard className="w-3.5 h-3.5" />
            <span>Rate Metric</span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-navy dark:text-ivory">
            {paymentPlan.ratePerSqFt || 'Market Valuation'}
          </p>
        </div>

        <div className="p-3.5 rounded bg-neutral-50 dark:bg-navy-950/60 border border-black/5 dark:border-white/5">
          <div className="flex items-center gap-1.5 text-gold text-xs font-semibold mb-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Possession</span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-navy dark:text-ivory">
            {paymentPlan.possessionTerms}
          </p>
        </div>
      </div>

      {/* Unit Tiers Table */}
      {paymentPlan.tiers && paymentPlan.tiers.length > 0 && (
        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-gold">
              Unit Configuration Breakdown
            </h4>
            <span className="text-[10px] text-neutral-500 font-mono">
              Official Schedule
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-black/10 dark:border-white/10 bg-neutral-100 dark:bg-navy-950/80 text-navy dark:text-ivory uppercase tracking-wider text-[10px]">
                  <th className="py-2.5 px-3 font-semibold">Unit Type</th>
                  <th className="py-2.5 px-3 font-semibold">Covered Area</th>
                  <th className="py-2.5 px-3 font-semibold">Booking / Down Payment</th>
                  <th className="py-2.5 px-3 font-semibold">Installment Plan</th>
                  <th className="py-2.5 px-3 font-semibold">Possession Terms</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5 dark:divide-white/5">
                {paymentPlan.tiers.map((tier, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-neutral-50 dark:hover:bg-white/[0.02] transition-colors text-neutral-700 dark:text-neutral-300"
                  >
                    <td className="py-3 px-3 font-medium text-navy dark:text-ivory">
                      {tier.unitType}
                    </td>
                    <td className="py-3 px-3 font-mono text-[11px] text-gold">
                      {tier.sizeSqFt}
                    </td>
                    <td className="py-3 px-3 font-semibold text-navy dark:text-ivory">
                      {tier.downPayment}
                    </td>
                    <td className="py-3 px-3 text-neutral-600 dark:text-neutral-400">
                      <div>{tier.monthlyInstallment}</div>
                      {tier.semiAnnualOrMilestone && (
                        <div className="text-[10px] text-neutral-500 mt-0.5">
                          {tier.semiAnnualOrMilestone}
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-3 text-[11px] text-neutral-600 dark:text-neutral-300">
                      {tier.possessionAmount || 'At Handover'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Plan Highlights & Shariah Compliance Notice */}
      <div className="mt-6 pt-5 border-t border-black/8 dark:border-white/10">
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-600 dark:text-neutral-400">
          {paymentPlan.highlights.map((hl, idx) => (
            <li key={idx} className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />
              <span>{hl}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 p-3 rounded bg-gold/10 border border-gold/30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-navy dark:text-ivory">
            <FileText className="w-4 h-4 text-gold shrink-0" />
            <span className="font-medium text-[11px]">
              Want a customized payment schedule for a specific floor or unit?
            </span>
          </div>
          <span className="text-[10px] uppercase font-bold text-gold tracking-wider shrink-0">
            Official Allotment on Request
          </span>
        </div>
      </div>
    </div>
  );
}
