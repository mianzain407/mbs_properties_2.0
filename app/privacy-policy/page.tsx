import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/hero/PageHeader';
import { contactDetails, legalCredentials } from '@/data/navigation';

export const metadata: Metadata = {
  title: 'Privacy Policy | MBS Properties (Private) Limited',
  description:
    'Data protection, client confidentiality, AML/CFT compliance, and inquiry privacy protocols for MBS PROPERTIES (PRIVATE) LIMITED (SECP CUIN 0357295 • FBR NTN K023680).',
  alternates: {
    canonical: 'https://www.mbsproperties.co/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        category="Corporate Governance & Privacy"
        title="Privacy Policy"
        description={`How ${legalCredentials.legalEntityName} collects, protects, and handles client consultation and inventory inquiry data.`}
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="py-16 sm:py-20 bg-ivory dark:bg-[#071522] transition-colors">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm text-neutral-700 dark:text-white/80 leading-relaxed">
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10 space-y-4">
            <h2 className="text-xl font-extrabold text-navy dark:text-ivory font-manrope">
              1. Corporate Identity &amp; Statutory Compliance
            </h2>
            <p>
              This website (<strong>{contactDetails.website}</strong>) is operated by{' '}
              <strong>{legalCredentials.legalEntityName}</strong>, incorporated with the Securities and Exchange Commission of Pakistan (SECP CUIN: <strong>{legalCredentials.secpCuin}</strong>) and registered with the Federal Board of Revenue (NTN &amp; Directorate General of DNFBPs Reg #: <strong>{legalCredentials.dnfbpRegNo}</strong>) under the Anti Money Laundering Act, 2010.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10 space-y-4">
            <h2 className="text-xl font-extrabold text-navy dark:text-ivory font-manrope">
              2. Information We Collect
            </h2>
            <p>
              When you submit a Private Client Consultation form, inquire about Buy/Sell inventory, or connect via WhatsApp, we collect only the details you voluntarily provide — including your name, email address, phone/WhatsApp number, country of residence, investor profile, and property preference.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10 space-y-4">
            <h2 className="text-xl font-extrabold text-navy dark:text-ivory font-manrope">
              3. How We Use &amp; Protect Client Data
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>To respond to property allocation, site visit, and investment advisory requests.</li>
              <li>To coordinate official developer bookings, computerized receipts, and SBP Roshan Digital Account (RDA) documentation when requested by the client.</li>
              <li>To satisfy mandatory statutory KYC / AML/CFT recordkeeping obligations required of FBR-registered DNFBP real estate brokers in Pakistan.</li>
              <li>We <strong>never sell, rent, or distribute</strong> client contact details to third-party marketing brokers.</li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10 space-y-4">
            <h2 className="text-xl font-extrabold text-navy dark:text-ivory font-manrope">
              4. Data Access &amp; Removal Requests
            </h2>
            <p>
              You may request review, correction, or deletion of your consultation inquiry record at any time by contacting our registered corporate office at{' '}
              <strong>{legalCredentials.registeredAddress}</strong>, emailing{' '}
              <a href={`mailto:${contactDetails.email}`} className="text-gold font-semibold hover:underline">
                {contactDetails.email}
              </a>
              , or calling <strong>{contactDetails.companyMobileDisplay}</strong> / <strong>{contactDetails.landlineDisplay}</strong>.
            </p>
            <p className="pt-2">
              <Link href="/credentials" className="text-gold font-bold hover:underline">
                Verify Corporate Credentials &amp; Registrations →
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
