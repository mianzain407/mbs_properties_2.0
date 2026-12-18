import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/hero/PageHeader';
import { contactDetails, legalCredentials, lahoreOfficeLocations } from '@/data/navigation';
import {
  ShieldCheck,
  Award,
  FileCheck2,
  ExternalLink,
  Building2,
  CheckCircle2,
  MapPin,
  Phone,
  MessageSquare,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Legal Registration & Corporate Credentials | SECP 0357295 • FBR NTN K023680',
  description:
    'Verify the statutory credentials of MBS PROPERTIES (PRIVATE) LIMITED: SECP Incorporation CUIN 0357295, FBR Taxpayer Registration NTN K023680, FBR DNFBP AML/CFT Broker Registration K023680, LCCI Membership, and Authorized Partnerships.',
  keywords: [
    'MBS PROPERTIES PRIVATE LIMITED',
    'MBS Properties SECP 0357295',
    'MBS Properties FBR NTN K023680',
    'FBR DNFBP Registered Property Broker Lahore',
    'Registered Real Estate Company Lahore Pakistan',
    'Trusted Real Estate Advisory Lahore',
  ],
  alternates: {
    canonical: 'https://www.mbsproperties.co/credentials',
  },
};

export default function CredentialsPage() {
  const credentialFaqs = [
    {
      q: 'Is MBS Properties safe and trusted for buying property in Lahore?',
      a: `Yes. ${legalCredentials.legalEntityName} operates with full statutory accountability: SECP Private Limited Incorporation (CUIN ${legalCredentials.secpCuin}), FBR NTN (${legalCredentials.fbrNtn}), and FBR DNFBP AML/CFT Broker Registration (${legalCredentials.dnfbpRegNo}). Led by LCCI Member Zulnurain Mustafa across 4 physical Lahore offices, all client investments follow direct documented developer allotments and official banking channels.`,
    },
    {
      q: 'How can I verify MBS Properties corporate registration online?',
      a: `You can verify MBS PROPERTIES (PRIVATE) LIMITED directly on the official SECP e-Services portal using Corporate Unique Identification Number (CUIN) ${legalCredentials.secpCuin} at ${legalCredentials.secpVerificationUrl}.`,
    },
    {
      q: 'What is MBS Properties FBR NTN and DNFBP registration number?',
      a: `MBS PROPERTIES (PRIVATE) LIMITED is registered with the Federal Board of Revenue (FBR — CTO Lahore) under NTN ${legalCredentials.fbrNtn} (21-Sep-2026) and with the Directorate General of DNFBPs, FBR as a registered Property Dealer or Broker for AML/CFT compliance under Registration # ${legalCredentials.dnfbpRegNo} (19-Oct-2026).`,
    },
    {
      q: 'What is the registered principal address of MBS PROPERTIES (PRIVATE) LIMITED?',
      a: `Its registered corporate office is ${legalCredentials.registeredAddress}, operating alongside 3 additional strategic Lahore offices in DHA Raya Commercial Market Phase 6, Etihad Town Phase 2, and Lavandus Block Bahria Town Lahore.`,
    },
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: credentialFaqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <PageHeader
        category="Corporate Governance & Statutory Compliance"
        title="Verified Legal Registration & Trust Credentials"
        description="Institutional transparency begins with statutory accountability. Verify MBS PROPERTIES (PRIVATE) LIMITED across SECP, FBR Inland Revenue, and FBR Directorate General of DNFBPs."
        breadcrumbs={[{ label: 'Legal Credentials' }]}
      />

      <section className="py-16 sm:py-24 bg-[#060F1A] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Card 1: SECP Certificate of Incorporation */}
            <div className="p-7 rounded-2xl bg-[#0B1F33] border border-gold/50 shadow-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-gold/20 border border-gold/40 text-gold text-[10px] font-bold uppercase tracking-wider">
                    SECP Incorporated
                  </span>
                  <FileCheck2 className="w-6 h-6 text-gold" />
                </div>
                <h2 className="text-xl font-extrabold font-manrope text-white">
                  Certificate of Incorporation
                </h2>
                <p className="text-xs text-white/60 mt-1">
                  Securities and Exchange Commission of Pakistan (SECP)
                </p>

                <dl className="mt-5 space-y-2.5 text-xs border-t border-white/10 pt-4">
                  <div className="flex justify-between gap-2">
                    <dt className="text-white/50">Legal Name:</dt>
                    <dd className="font-bold text-white text-right">{legalCredentials.legalEntityName}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-white/50">CUIN / Inc. No.:</dt>
                    <dd className="font-mono font-bold text-gold">{legalCredentials.secpCuin}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-white/50">Structure:</dt>
                    <dd className="text-white/90 text-right">Limited by Shares</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-white/50">Statute:</dt>
                    <dd className="text-white/90 text-right">Companies Act, 2017 (Sec 16)</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-white/50">Incorporated:</dt>
                    <dd className="font-mono text-white/90">{legalCredentials.incorporationDateDisplay}</dd>
                  </div>
                </dl>
              </div>

              <a
                href={legalCredentials.secpVerificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full py-3 px-4 rounded-xl bg-gold hover:bg-gold-400 text-navy-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <span>Verify on SECP Official Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Card 2: FBR NTN Taxpayer Certificate */}
            <div className="p-7 rounded-2xl bg-[#0B1F33] border border-white/15 hover:border-gold/50 transition-colors shadow-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
                    FBR Tax Registered
                  </span>
                  <ShieldCheck className="w-6 h-6 text-gold" />
                </div>
                <h2 className="text-xl font-extrabold font-manrope text-white">
                  Taxpayer Registration (NTN)
                </h2>
                <p className="text-xs text-white/60 mt-1">
                  Federal Board of Revenue — Inland Revenue Services
                </p>

                <dl className="mt-5 space-y-2.5 text-xs border-t border-white/10 pt-4">
                  <div className="flex justify-between gap-2">
                    <dt className="text-white/50">NTN / Reg No.:</dt>
                    <dd className="font-mono font-bold text-gold">{legalCredentials.fbrNtn}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-white/50">Taxpayer Type:</dt>
                    <dd className="text-white/90">Company</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-white/50">Tax Office:</dt>
                    <dd className="text-white/90">{legalCredentials.fbrTaxOffice}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-white/50">Registered:</dt>
                    <dd className="font-mono text-white/90">{legalCredentials.fbrRegistrationDateDisplay}</dd>
                  </div>
                  <div className="pt-2 border-t border-white/10">
                    <dt className="text-white/50 mb-1">Registered Address:</dt>
                    <dd className="text-white/90 leading-relaxed">{legalCredentials.registeredAddress}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 text-[11px] text-white/60">
                Registered under Section 181C of the Income Tax Ordinance 2001.
              </div>
            </div>

            {/* Card 3: FBR DNFBP AML/CFT Registration */}
            <div className="p-7 rounded-2xl bg-[#0B1F33] border border-white/15 hover:border-gold/50 transition-colors shadow-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-gold/20 border border-gold/40 text-gold text-[10px] font-bold uppercase tracking-wider">
                    AML / CFT Compliant
                  </span>
                  <Award className="w-6 h-6 text-gold" />
                </div>
                <h2 className="text-xl font-extrabold font-manrope text-white">
                  FBR DNFBP Registration
                </h2>
                <p className="text-xs text-white/60 mt-1">
                  Directorate General of DNFBPs, FBR Lahore
                </p>

                <dl className="mt-5 space-y-2.5 text-xs border-t border-white/10 pt-4">
                  <div className="flex justify-between gap-2">
                    <dt className="text-white/50">Registration #:</dt>
                    <dd className="font-mono font-bold text-gold">{legalCredentials.dnfbpRegNo}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-white/50">Activity:</dt>
                    <dd className="font-semibold text-white">{legalCredentials.dnfbpActivity}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-white/50">Date of Reg.:</dt>
                    <dd className="font-mono text-white/90">{legalCredentials.dnfbpRegDateDisplay}</dd>
                  </div>
                  <div className="pt-2 border-t border-white/10">
                    <dt className="text-white/50 mb-1">Statutory Compliance:</dt>
                    <dd className="text-white/90 leading-relaxed">
                      Anti Money Laundering Act, 2010 — AML/CFT Verified Real Estate Brokerage
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 text-[11px] text-emerald-400 font-semibold">
                Safe for Domestic &amp; Overseas SBP / RDA Transactions
              </div>
            </div>
          </div>

          {/* Leadership & 4 Offices */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-7 rounded-2xl bg-[#0B1F33]/80 border border-white/10">
              <h3 className="text-base font-bold text-gold uppercase tracking-wider mb-4 flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                <span>Executive Leadership &amp; Memberships</span>
              </h3>
              <ul className="space-y-3 text-xs text-white/85">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>
                    <strong>{contactDetails.founderAndCeo}</strong> — {contactDetails.founderTitle} ({contactDetails.founderChamberMembership}; {contactDetails.founderYouthParliament})
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>
                    <strong>{contactDetails.partnerName}</strong> — {contactDetails.partnerTitle} ({contactDetails.partnerPhoneDisplay})
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>
                    <strong>Authorized Developer Partner:</strong> ABS Developers • Etihad Town (Phases 1–5, Priority Phase 5) • Urban City Lahore
                  </span>
                </li>
              </ul>
            </div>

            <div className="p-7 rounded-2xl bg-[#0B1F33]/80 border border-white/10">
              <h3 className="text-base font-bold text-gold uppercase tracking-wider mb-4 flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>4 Verified Lahore Physical Offices</span>
              </h3>
              <ul className="space-y-2.5 text-xs text-white/85">
                {lahoreOfficeLocations.map((o) => (
                  <li key={o.id} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-1.5" />
                    <span>
                      <strong className="text-white">{o.name}:</strong> {o.address}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap gap-3">
                <a
                  href={`tel:${contactDetails.companyMobile}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-gold hover:underline"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{contactDetails.companyMobileDisplay}</span>
                </a>
                <a
                  href={`https://wa.me/${contactDetails.companyWhatsapp}?text=Hello%20MBS%20Properties,%20I%20would%20like%20to%20consult%20with%20your%20registered%20advisory%20desk.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:underline"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Official Line</span>
                </a>
              </div>
            </div>
          </div>

          {/* Buyer Protection & Safe Transaction Protocol */}
          <div className="mt-8 p-7 rounded-2xl bg-gradient-to-r from-[#0B1F33] to-[#081523] border border-emerald-500/35 shadow-xl">
            <h3 className="text-base font-bold text-emerald-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5" />
              <span>Buyer Protection &amp; Safe Payment Protocol</span>
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-white/85">
              <li className="p-4 rounded-xl bg-black/30 border border-white/10">
                <strong className="text-white block mb-1">1. Official Developer Banking Channels</strong>
                Bookings and installments are paid via Pay Orders, Crossed Cheques, Bank Transfers, or SBP Roshan Digital Account (RDA) with official developer receipts.
              </li>
              <li className="p-4 rounded-xl bg-black/30 border border-white/10">
                <strong className="text-white block mb-1">2. Statutory Corporate Accountability</strong>
                Backed by SECP Private Limited incorporation (CUIN {legalCredentials.secpCuin}), FBR NTN ({legalCredentials.fbrNtn}), and FBR DNFBP AML/CFT compliance.
              </li>
              <li className="p-4 rounded-xl bg-black/30 border border-white/10">
                <strong className="text-white block mb-1">3. On-Ground Physical Presence</strong>
                4 staffed offices across Lahore (DHA Raya, Etihad Town Phase 2, 499 Bilal Block Nishtar Colony, Lavandus Block Bahria Town) with verified landline {contactDetails.landlineDisplay}.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 bg-ivory dark:bg-[#071522]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-navy dark:text-ivory font-manrope mb-6 text-center">
            Verification Questions &amp; Answers
          </h2>
          <div className="space-y-4">
            {credentialFaqs.map((faq) => (
              <div
                key={faq.q}
                className="p-5 rounded-xl bg-white dark:bg-[#0B1F33] border border-black/8 dark:border-white/10"
              >
                <h3 className="text-sm font-bold text-navy dark:text-gold">{faq.q}</h3>
                <p className="mt-2 text-xs sm:text-sm text-neutral-600 dark:text-white/75 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/projects" className="text-xs font-bold text-gold hover:underline uppercase tracking-wider">
              Explore Vetted Investment Portfolio →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
