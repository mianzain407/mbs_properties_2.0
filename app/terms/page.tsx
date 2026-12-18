import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/hero/PageHeader';
import { contactDetails, legalCredentials } from '@/data/navigation';

export const metadata: Metadata = {
  title: 'Terms of Service & Fiduciary Disclosures | MBS Properties (Private) Limited',
  description:
    'Terms of use, official developer allocation protocols, direct banking standards, and legal disclosures for MBS PROPERTIES (PRIVATE) LIMITED.',
  alternates: {
    canonical: 'https://www.mbsproperties.co/terms',
  },
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        category="Regulatory & Advisory Disclosures"
        title="Terms of Service"
        description={`Advisory scope, official allotment procedures, and fiduciary terms governing ${legalCredentials.legalEntityName}.`}
        breadcrumbs={[{ label: 'Terms of Service' }]}
      />

      <section className="py-16 sm:py-20 bg-ivory dark:bg-[#071522] transition-colors">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm text-neutral-700 dark:text-white/80 leading-relaxed">
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10 space-y-4">
            <h2 className="text-xl font-extrabold text-navy dark:text-ivory font-manrope">
              1. Advisory Scope &amp; Authorized Partnerships
            </h2>
            <p>
              <strong>{legalCredentials.legalEntityName}</strong> (SECP CUIN: {legalCredentials.secpCuin} • FBR NTN &amp; DNFBP Reg #: {legalCredentials.dnfbpRegNo}) serves as an Official Authorized Channel Partner for <strong>ABS Developers</strong>, <strong>Etihad Town Lahore</strong>, and <strong>Urban City Lahore</strong>, alongside curated general buy, sell, and commercial real estate transactions in Pakistan.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10 space-y-4">
            <h2 className="text-xl font-extrabold text-navy dark:text-ivory font-manrope">
              2. Pricing, Availability &amp; Developer Schedules
            </h2>
            <p>
              Plot prices, apartment floorplans, commercial plaza inventories, and installment schedules displayed across this website or live Inventory listings are subject to unit availability and updated official developer rate sheets at the time of booking or token execution.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10 space-y-4">
            <h2 className="text-xl font-extrabold text-navy dark:text-ivory font-manrope">
              3. Payment &amp; Banking Verification Standard
            </h2>
            <p>
              Clients are strongly advised to execute developer bookings and installments strictly through verified banking channels (Pay Orders, Crossed Cheques, Wire Transfers, or State Bank of Pakistan Roshan Digital Account [RDA]) accompanied by official developer receipts or verified transfer deeds.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10 space-y-4">
            <h2 className="text-xl font-extrabold text-navy dark:text-ivory font-manrope">
              4. Market Risk Disclosure
            </h2>
            <p>
              Real estate investments involve developmental, regulatory, and market liquidity factors. {legalCredentials.legalEntityName} provides institutional due diligence and transparent advisory representation, and does not guarantee fixed speculative financial returns.
            </p>
            <p className="pt-2">
              Questions regarding these terms can be directed to{' '}
              <a href={`mailto:${contactDetails.email}`} className="text-gold font-semibold hover:underline">
                {contactDetails.email}
              </a>{' '}
              or <Link href="/contact" className="text-gold font-bold hover:underline">our Lahore Advisory Offices →</Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
