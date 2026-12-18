'use client';

import React, { useMemo, useState, useEffect } from 'react';
import {
  Calculator,
  Calendar,
  Coins,
  Info,
  MapPin,
  MessageSquare,
  RotateCcw,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import type {
  PaymentPlanCategory,
  PaymentPlanGroup,
} from '@/data/etihad-payment-plans';
import { contactDetails } from '@/data/navigation';

type PremiumKey = 'standard' | 'corner' | 'park' | 'both' | 'road50';

const PREMIUM_OPTIONS: {
  key: PremiumKey;
  label: string;
  pct: number;
  requires50Ft?: boolean;
}[] = [
  { key: 'standard', label: 'Standard (0%)', pct: 0 },
  { key: 'corner', label: 'Corner (+10%)', pct: 10 },
  { key: 'park', label: 'Park Facing (+10%)', pct: 10 },
  { key: 'both', label: 'Corner + Park (+15%)', pct: 15 },
  { key: 'road50', label: '50ft+ Wide Road (+10%)', pct: 10, requires50Ft: true },
];

function formatPKR(value: number): string {
  return `PKR ${Math.round(value).toLocaleString('en-PK')}`;
}

function formatCompactPKR(value: number): string {
  if (value >= 10000000) {
    return `${(value / 10000000).toFixed(2).replace(/\.00$/, '')} Crore`;
  }
  if (value >= 100000) {
    return `${(value / 100000).toFixed(2).replace(/\.00$/, '')} Lac`;
  }
  return Math.round(value).toLocaleString('en-PK');
}

interface PaymentPlanCalculatorProps {
  plans: PaymentPlanGroup[];
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  defaultGroupId?: string;
  defaultCategory?: PaymentPlanCategory;
  categoryFilter?: PaymentPlanCategory;
  className?: string;
}

export function PaymentPlanCalculator({
  plans,
  eyebrow = 'Interactive Installment & Daily Savings Planner',
  heading = 'Calculate Your Plot Plan & Daily Savings Target',
  subheading = 'Adjust phase, plot size, location category, and down payment percentage with the live slider to see your exact monthly installment and how much to save per day.',
  defaultGroupId,
  defaultCategory,
  categoryFilter,
  className = '',
}: PaymentPlanCalculatorProps) {
  const eligibleGroups = useMemo(() => {
    if (!categoryFilter) return plans;
    return plans
      .map((g) => ({
        ...g,
        options: g.options.filter((opt) => opt.category === categoryFilter),
      }))
      .filter((g) => g.options.length > 0);
  }, [plans, categoryFilter]);

  const initialGroup =
    eligibleGroups.find((g) => g.id === defaultGroupId) || eligibleGroups[0];

  const [groupId, setGroupId] = useState<string>(initialGroup?.id || '');

  const activeGroup = useMemo(
    () =>
      eligibleGroups.find((g) => g.id === groupId) || eligibleGroups[0],
    [eligibleGroups, groupId]
  );

  const availableCategories = useMemo(() => {
    if (!activeGroup) return [];
    const cats = Array.from(new Set(activeGroup.options.map((o) => o.category)));
    return cats;
  }, [activeGroup]);

  const [category, setCategory] = useState<PaymentPlanCategory>(
    categoryFilter ||
      (defaultCategory && availableCategories.includes(defaultCategory)
        ? defaultCategory
        : availableCategories[0] || 'Residential')
  );

  // Sync category if group changes and no longer supports previous category
  useEffect(() => {
    if (!activeGroup) return;
    if (categoryFilter) {
      setCategory(categoryFilter);
      return;
    }
    if (!availableCategories.includes(category)) {
      setCategory(availableCategories[0] || 'Residential');
    }
  }, [activeGroup, availableCategories, category, categoryFilter]);

  const categoryOptions = useMemo(() => {
    if (!activeGroup) return [];
    return activeGroup.options.filter((o) => o.category === category);
  }, [activeGroup, category]);

  const [optionId, setOptionId] = useState<string>(
    categoryOptions[0]?.id || ''
  );

  useEffect(() => {
    if (
      categoryOptions.length > 0 &&
      !categoryOptions.some((o) => o.id === optionId)
    ) {
      setOptionId(categoryOptions[0].id);
    }
  }, [categoryOptions, optionId]);

  const activeOption = useMemo(
    () =>
      categoryOptions.find((o) => o.id === optionId) || categoryOptions[0],
    [categoryOptions, optionId]
  );

  const [premiumKey, setPremiumKey] = useState<PremiumKey>('standard');
  const [downPaymentPct, setDownPaymentPct] = useState<number>(
    activeOption?.downPaymentPct || 20
  );

  // Reset premium option if switching away from a group that supports 50ft+ wide road
  useEffect(() => {
    if (premiumKey === 'road50' && !activeGroup?.supports50FtRoad) {
      setPremiumKey('standard');
    }
  }, [activeGroup, premiumKey]);

  const activeOptionId = activeOption?.id;
  const activeBaseDownPct = activeOption?.downPaymentPct;

  // Reset slider to the newly selected plot's official booking %
  useEffect(() => {
    if (activeOptionId && typeof activeBaseDownPct === 'number') {
      setDownPaymentPct(activeBaseDownPct);
    }
  }, [activeOptionId, activeBaseDownPct]);

  const activePremium = useMemo(
    () =>
      PREMIUM_OPTIONS.find((p) => p.key === premiumKey) || PREMIUM_OPTIONS[0],
    [premiumKey]
  );

  const computed = useMemo(() => {
    if (!activeOption) return null;

    const isExactOfficial =
      activePremium.pct === 0 &&
      downPaymentPct === activeOption.downPaymentPct;

    const scale = 1 + activePremium.pct / 100;
    const totalPrice = isExactOfficial
      ? activeOption.totalPrice
      : Math.round(activeOption.totalPrice * scale);

    const downPaymentAmount = isExactOfficial
      ? activeOption.downPayment
      : Math.round(totalPrice * (downPaymentPct / 100));

    const baseDownScaled = Math.round(activeOption.downPayment * scale);
    const baseInstallmentsTotalScaled = Math.round(
      activeOption.installmentAmount * activeOption.installmentCount * scale
    );
    const possessionBaseScaled = Math.round(
      activeOption.possessionAmount * scale
    );

    const confirmationAmount = activeOption.confirmationAmount
      ? isExactOfficial
        ? activeOption.confirmationAmount
        : Math.round(activeOption.confirmationAmount * scale)
      : 0;

    const allocationAmount = activeOption.allocationAmount
      ? isExactOfficial
        ? activeOption.allocationAmount
        : Math.round(activeOption.allocationAmount * scale)
      : 0;

    const ballotAmount = activeOption.ballotAmount
      ? isExactOfficial
        ? activeOption.ballotAmount
        : Math.round(activeOption.ballotAmount * scale)
      : 0;

    const balloonTotal = activeOption.balloonTotal
      ? isExactOfficial
        ? activeOption.balloonTotal
        : Math.round(activeOption.balloonTotal * scale)
      : 0;

    const semiAnnualBaseScaled =
      activeOption.semiAnnualAmount && activeOption.semiAnnualCount
        ? Math.round(
            activeOption.semiAnnualAmount * activeOption.semiAnnualCount * scale
          )
        : 0;

    const extraDown = downPaymentAmount - baseDownScaled;
    const remainingInstallmentPool = Math.max(
      0,
      baseInstallmentsTotalScaled - extraDown
    );
    const excessOverInstallments = Math.max(
      0,
      extraDown - baseInstallmentsTotalScaled
    );

    const remainingSemiAnnualPool = Math.max(
      0,
      semiAnnualBaseScaled - excessOverInstallments
    );
    const excessOverSemiAnnual = Math.max(
      0,
      excessOverInstallments - semiAnnualBaseScaled
    );

    const semiAnnualAmount =
      activeOption.semiAnnualAmount && activeOption.semiAnnualCount
        ? isExactOfficial
          ? activeOption.semiAnnualAmount
          : Math.round(remainingSemiAnnualPool / activeOption.semiAnnualCount)
        : 0;

    const possessionAmount = isExactOfficial
      ? activeOption.possessionAmount
      : Math.max(0, possessionBaseScaled - excessOverSemiAnnual);

    const installmentAmount = isExactOfficial
      ? activeOption.installmentAmount
      : activeOption.installmentCount > 0
      ? Math.round(remainingInstallmentPool / activeOption.installmentCount)
      : 0;

    const totalInstallmentsStream =
      installmentAmount * activeOption.installmentCount;

    const monthlyEquivalent =
      activeOption.installmentType === 'monthly'
        ? installmentAmount
        : Math.round(totalInstallmentsStream / activeOption.tenureMonths);

    const dailySavingInstallment = Math.round(monthlyEquivalent / 30);
    const weeklySavingInstallment = Math.round(monthlyEquivalent / 4.33);

    const remainingAfterDown = Math.max(0, totalPrice - downPaymentAmount);
    const allInDailySaving = Math.round(
      remainingAfterDown / (activeOption.tenureMonths * 30)
    );

    return {
      isExactOfficial,
      totalPrice,
      downPaymentAmount,
      confirmationAmount,
      installmentAmount,
      semiAnnualAmount,
      allocationAmount,
      monthlyEquivalent,
      dailySavingInstallment,
      weeklySavingInstallment,
      allInDailySaving,
      ballotAmount,
      balloonTotal,
      possessionAmount,
      remainingAfterDown,
    };
  }, [activeOption, activePremium.pct, downPaymentPct]);

  if (!activeGroup || !activeOption || !computed) {
    return null;
  }

  const sliderMin = activeOption.downPaymentPct;
  const sliderMax = 55;
  const sliderProgressPct =
    ((downPaymentPct - sliderMin) / (sliderMax - sliderMin)) * 100;

  const optionalMilestoneCount =
    (computed.confirmationAmount > 0 ? 1 : 0) +
    (computed.semiAnnualAmount > 0 ? 1 : 0) +
    (computed.allocationAmount > 0 ? 1 : 0) +
    (computed.ballotAmount > 0 ? 1 : 0);

  const extraWhatsappLines = [
    computed.confirmationAmount > 0
      ? `• ${activeOption.confirmationLabel || 'Confirmation (30 Days)'}: ${formatPKR(computed.confirmationAmount)}`
      : null,
    computed.semiAnnualAmount > 0 && activeOption.semiAnnualCount
      ? `• ${activeOption.semiAnnualCount} Semi-Annual Installments: ${formatPKR(computed.semiAnnualAmount)} each`
      : null,
    computed.allocationAmount > 0
      ? `• Allocation: ${formatPKR(computed.allocationAmount)}`
      : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappSummary = encodeURIComponent(
    `Assalam-o-Alaikum MBS Properties Desk, I used the Interactive Payment Planner on your website and would like to verify availability for:\n• Project: ${activeGroup.name}\n• Category / Size: ${activeOption.category} — ${activeOption.sizeLabel}\n• Plot Type: ${activePremium.label}\n• Adjusted Price: ${formatPKR(computed.totalPrice)}\n• Down Payment (${downPaymentPct}%): ${formatPKR(computed.downPaymentAmount)}\n• ${
      activeOption.installmentType === 'monthly'
        ? `${activeOption.installmentCount} Monthly Installments`
        : `${activeOption.installmentCount} Scheduled Installments`
    }: ${formatPKR(computed.installmentAmount)}${extraWhatsappLines ? `\n${extraWhatsappLines}` : ''}\n• Daily Savings Est: ${formatPKR(computed.dailySavingInstallment)}/day\nPlease share latest quota & booking procedure.`
  );

  const whatsappHref = `https://wa.me/${contactDetails.companyWhatsapp}?text=${whatsappSummary}`;

  const handleReset = () => {
    setPremiumKey('standard');
    setDownPaymentPct(activeOption.downPaymentPct);
  };

  return (
    <section
      id="payment-calculator"
      className={`rounded-3xl bg-white dark:bg-[#0B1F33] border border-gold/30 shadow-xl overflow-hidden ${className}`}
    >
      {/* Top Header Strip */}
      <div className="bg-gradient-to-r from-[#071422] via-[#0B1F33] to-[#0E2942] px-6 sm:px-8 lg:px-10 py-6 sm:py-8 border-b border-gold/25">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-bold text-gold">
              <Calculator className="w-3.5 h-3.5" />
              <span>{eyebrow}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-2">
              {heading}
            </h2>
            <p className="text-xs sm:text-sm text-white/75 mt-1.5 leading-relaxed">
              {subheading}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span
              className={`px-3 py-1.5 rounded-full text-[11px] font-bold border ${
                activeGroup.devChargesIncluded
                  ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                  : 'bg-amber-500/15 border-amber-400/40 text-amber-200'
              }`}
            >
              {activeGroup.devChargesIncluded
                ? 'Development Charges Included'
                : 'Cost of Land Only (Dev Charges Separate)'}
            </span>
            <span className="px-3 py-1.5 rounded-full bg-gold/15 border border-gold/35 text-gold text-[11px] font-bold">
              {activeGroup.tenureLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Calculator Body */}
      <div className="p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 items-start">
          {/* LEFT CONTROLS (7 cols) */}
          <div className="lg:col-span-7 min-w-0 space-y-6">
            {/* Step 1: Phase / Block Selector */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 mb-2.5">
                <label className="text-[11px] uppercase tracking-[0.18em] font-bold text-navy dark:text-gold shrink-0">
                  1. Select Phase / Enclave
                </label>
                <span className="text-[11px] text-neutral-500 dark:text-white/60 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-gold shrink-0" />
                  <span>{activeGroup.location}</span>
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {eligibleGroups.map((group) => {
                  const selected = group.id === activeGroup.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => setGroupId(group.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
                        selected
                          ? 'bg-gold text-navy-950 border-gold shadow-sm'
                          : 'bg-neutral-50 dark:bg-white/5 text-navy dark:text-white/80 border-black/10 dark:border-white/10 hover:border-gold/50'
                      }`}
                    >
                      {group.shortName}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Category & Plot Size */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {availableCategories.length > 1 && !categoryFilter && (
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] font-bold text-navy dark:text-gold mb-2.5">
                    2. Plot Category
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {availableCategories.map((cat) => {
                      const selected = cat === category;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setCategory(cat)}
                          className={`px-3 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                            selected
                              ? 'bg-[#0B1F33] dark:bg-gold text-white dark:text-navy-950 border-[#0B1F33] dark:border-gold'
                              : 'bg-neutral-50 dark:bg-white/5 text-navy dark:text-white/80 border-black/10 dark:border-white/10 hover:border-gold/50'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div
                className={
                  availableCategories.length > 1 && !categoryFilter
                    ? ''
                    : 'sm:col-span-2'
                }
              >
                <label className="block text-[11px] uppercase tracking-[0.18em] font-bold text-navy dark:text-gold mb-2.5">
                  {availableCategories.length > 1 && !categoryFilter
                    ? '3. Plot Size'
                    : '2. Select Plot Size'}
                </label>
                <div className="flex flex-wrap gap-2">
                  {categoryOptions.map((opt) => {
                    const selected = opt.id === activeOption.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setOptionId(opt.id)}
                        className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                          selected
                            ? 'bg-[#0B1F33] dark:bg-gold text-white dark:text-navy-950 border-[#0B1F33] dark:border-gold shadow-sm'
                            : 'bg-neutral-50 dark:bg-white/5 text-navy dark:text-white/80 border-black/10 dark:border-white/10 hover:border-gold/50'
                        }`}
                      >
                        {opt.sizeLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 3: Interactive Down Payment % Slider */}
            <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-[#071422]/80 border border-black/10 dark:border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.18em] font-bold text-navy dark:text-gold">
                    Down Payment Flexibility Slider
                  </span>
                  <p className="text-xs text-neutral-500 dark:text-white/60 mt-0.5">
                    Increase upfront booking to lower your monthly &amp; daily installment load
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-lg bg-gold/15 border border-gold/40 text-gold-700 dark:text-gold text-sm font-black">
                    {downPaymentPct}% Down
                  </span>
                  {!computed.isExactOfficial && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white dark:bg-white/10 border border-black/10 dark:border-white/15 text-navy dark:text-white/80 hover:border-gold transition-colors"
                      title="Reset to official schedule"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Official Plan
                    </button>
                  )}
                </div>
              </div>

              <div className="relative pt-2 pb-1">
                <input
                  type="range"
                  min={sliderMin}
                  max={sliderMax}
                  step={1}
                  value={downPaymentPct}
                  onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                  aria-label="Down Payment Percentage Slider"
                  className="w-full h-2.5 rounded-full appearance-none cursor-pointer accent-[#D4AF37]"
                  style={{
                    background: `linear-gradient(to right, #D4AF37 0%, #D4AF37 ${sliderProgressPct}%, rgba(148,163,184,0.3) ${sliderProgressPct}%, rgba(148,163,184,0.3) 100%)`,
                  }}
                />
                <div className="flex justify-between text-[11px] font-semibold text-neutral-500 dark:text-white/50 mt-2">
                  <span>{sliderMin}% (Official Booking)</span>
                  <span>35%</span>
                  <span>{sliderMax}% (Low Monthly)</span>
                </div>
              </div>
            </div>

            {/* Step 4: Plot Location / Category Factor */}
            <div>
              <label className="block text-[11px] uppercase tracking-[0.18em] font-bold text-navy dark:text-gold mb-2.5">
                Location Category / Premium Factor
              </label>
              <div className="flex flex-wrap gap-2">
                {PREMIUM_OPTIONS.filter(
                  (p) => !p.requires50Ft || activeGroup.supports50FtRoad
                ).map((prem) => {
                  const selected = prem.key === premiumKey;
                  return (
                    <button
                      key={prem.key}
                      type="button"
                      onClick={() => setPremiumKey(prem.key)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all border ${
                        selected
                          ? 'bg-gold/20 border-gold text-navy dark:text-gold font-bold'
                          : 'bg-neutral-50 dark:bg-white/5 text-neutral-700 dark:text-white/75 border-black/10 dark:border-white/10 hover:border-gold/40'
                      }`}
                    >
                      {prem.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Terms & Fiduciary Disclaimer Box */}
            <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-white/5 border border-black/8 dark:border-white/10 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-navy dark:text-gold uppercase tracking-wider">
                <Info className="w-3.5 h-3.5" />
                <span>Schedule Terms — {activeGroup.shortName}</span>
              </div>
              <ul className="space-y-1 text-xs text-neutral-600 dark:text-white/70">
                {activeGroup.terms.map((term, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1 h-1 rounded-full bg-gold shrink-0 mt-1.5" />
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT LIVE BREAKDOWN & DAILY SAVINGS PANEL (5 cols) */}
          <div className="lg:col-span-5 min-w-0 flex flex-col justify-between gap-5">
            <div className="rounded-2xl bg-gradient-to-br from-[#071422] via-[#0B1F33] to-[#102A45] p-6 sm:p-7 border border-gold/35 text-white space-y-5 shadow-lg">
              {/* Plan Badge + Total Price */}
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-white/10">
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-[0.18em] font-bold text-gold block">
                    {activeGroup.shortName} • {activeOption.sizeLabel}{' '}
                    {activeOption.category}
                  </span>
                  <div className="text-2xl sm:text-3xl font-black tracking-tight text-white mt-1 tabular-nums">
                    {formatPKR(computed.totalPrice)}
                  </div>
                  <p className="text-[11px] text-white/65 mt-0.5">
                    Approx. {formatCompactPKR(computed.totalPrice)} •{' '}
                    {activePremium.label}
                  </p>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider shrink-0 ${
                    computed.isExactOfficial
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                      : 'bg-gold/20 text-gold border border-gold/40'
                  }`}
                >
                  {computed.isExactOfficial ? 'Official Base' : 'Custom Model'}
                </span>
              </div>

              {/* HERO DAILY SAVINGS HIGHLIGHT */}
              <div className="rounded-2xl bg-gradient-to-r from-gold/20 via-gold/10 to-transparent border border-gold/50 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] font-bold text-gold">
                    <Coins className="w-4 h-4 shrink-0" />
                    <span>Daily Savings Required</span>
                  </div>
                  <span className="text-[10px] text-white/70 font-medium">
                    To cover monthly plan
                  </span>
                </div>
                <div className="mt-2 flex items-baseline gap-2 flex-wrap">
                  <span className="text-3xl sm:text-4xl font-black text-white tabular-nums">
                    {formatPKR(computed.dailySavingInstallment)}
                  </span>
                  <span className="text-xs font-semibold text-gold shrink-0">/ Day</span>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-white/75">
                  <span className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-gold" />
                    Weekly: <strong>{formatPKR(computed.weeklySavingInstallment)}</strong>
                  </span>
                  <span>
                    All-in ({activeOption.tenureMonths}m avg):{' '}
                    <strong>{formatPKR(computed.allInDailySaving)}/day</strong>
                  </span>
                </div>
              </div>

              {/* Core Installment Breakdown Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-[10px] uppercase tracking-wider text-white/60 font-semibold">
                    Booking / Down ({downPaymentPct}%)
                  </div>
                  <div className="text-base sm:text-lg font-bold text-white mt-1">
                    {formatPKR(computed.downPaymentAmount)}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-[10px] uppercase tracking-wider text-white/60 font-semibold">
                    {activeOption.installmentType === 'monthly'
                      ? `${activeOption.installmentCount} Monthly Installments`
                      : `${activeOption.installmentCount} Scheduled Installments`}
                  </div>
                  <div className="text-base sm:text-lg font-bold text-gold mt-1">
                    {formatPKR(computed.installmentAmount)}
                  </div>
                  {activeOption.installmentType === 'periodic' && (
                    <div className="text-[10px] text-white/60 mt-0.5">
                      ~{formatPKR(computed.monthlyEquivalent)}/mo equiv.
                    </div>
                  )}
                </div>

                {computed.confirmationAmount > 0 && (
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-[10px] uppercase tracking-wider text-white/60 font-semibold">
                      {activeOption.confirmationLabel || 'Confirmation (30 Days)'}
                    </div>
                    <div className="text-sm sm:text-base font-bold text-white mt-1">
                      {formatPKR(computed.confirmationAmount)}
                    </div>
                  </div>
                )}

                {computed.semiAnnualAmount > 0 && activeOption.semiAnnualCount && (
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-[10px] uppercase tracking-wider text-white/60 font-semibold">
                      {activeOption.semiAnnualCount} Semi-Annual Installments
                    </div>
                    <div className="text-sm sm:text-base font-bold text-white mt-1">
                      {formatPKR(computed.semiAnnualAmount)}
                    </div>
                  </div>
                )}

                {computed.allocationAmount > 0 && (
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-[10px] uppercase tracking-wider text-white/60 font-semibold">
                      Allocation Amount
                    </div>
                    <div className="text-sm sm:text-base font-bold text-white mt-1">
                      {formatPKR(computed.allocationAmount)}
                    </div>
                  </div>
                )}

                {computed.ballotAmount > 0 && (
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <div className="text-[10px] uppercase tracking-wider text-white/60 font-semibold">
                      {activeOption.ballotLabel || 'Ballot Amount'}
                    </div>
                    <div className="text-sm sm:text-base font-bold text-white mt-1">
                      {formatPKR(computed.ballotAmount)}
                    </div>
                  </div>
                )}

                <div
                  className={`p-3.5 rounded-xl bg-white/5 border border-white/10 ${
                    optionalMilestoneCount % 2 === 0 ? 'col-span-2' : ''
                  }`}
                >
                  <div className="text-[10px] uppercase tracking-wider text-white/60 font-semibold">
                    On Possession{' '}
                    {activeOption.possessionPctLabel
                      ? `(${activeOption.possessionPctLabel})`
                      : ''}
                  </div>
                  <div className="text-sm sm:text-base font-bold text-white mt-1">
                    {formatPKR(computed.possessionAmount)}
                  </div>
                </div>
              </div>

              {/* Balloon Summary if present */}
              {activeOption.balloonSummary && (
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-start gap-2 text-xs text-white/80">
                  <Calendar className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">
                      Balloon Schedule:{' '}
                    </span>
                    <span>{activeOption.balloonSummary}</span>
                    {activePremium.pct > 0 && (
                      <span className="block text-[10px] text-gold/90 mt-0.5">
                        Adjusted total with +{activePremium.pct}% category factor:{' '}
                        {formatPKR(computed.balloonTotal)}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Direct WhatsApp Verification CTA */}
              <div className="pt-1 space-y-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-xl bg-gold hover:bg-gold/90 text-navy-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>Discuss Plan</span>
                </a>
                <div className="flex items-start justify-center gap-1.5 text-[11px] text-white/65 text-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    Verified Official Quota Form Advisory • {activeGroup.devChargesNote}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
