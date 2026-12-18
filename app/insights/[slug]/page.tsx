import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { insights } from '@/data/insights';
import { contactDetails, legalCredentials } from '@/data/navigation';
import {
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  Building2,
  ChevronRight,
  Clock,
  MessageSquare,
  Phone,
  ShieldCheck,
} from 'lucide-react';

export async function generateStaticParams() {
  return insights.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const insight = insights.find((item) => item.slug === params.slug);
  if (!insight) {
    return { title: 'Briefing Not Found' };
  }

  return {
    title: `${insight.title} | MBS Advisory Insights`,
    description: insight.summary,
    keywords: [
      insight.title,
      insight.category,
      'MBS Properties Lahore',
      'SECP CUIN 0357295',
      'FBR DNFBP K023680',
      'Etihad Town Lahore',
      'Urban City Lahore',
      'ABS Developers Authorized Partner',
    ],
    alternates: {
      canonical: `https://www.mbsproperties.co/insights/${insight.slug}`,
    },
    openGraph: {
      type: 'article',
      title: `${insight.title} | MBS Properties`,
      description: insight.summary,
      url: `https://www.mbsproperties.co/insights/${insight.slug}`,
      images: [
        {
          url: insight.heroImage,
          alt: insight.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: insight.title,
      description: insight.summary,
      images: [insight.heroImage],
    },
  };
}

export default function InsightDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const insight = insights.find((item) => item.slug === params.slug);

  if (!insight) {
    notFound();
  }

  const relatedInsights = insights.filter((item) => item.slug !== insight.slug).slice(0, 3);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: insight.title,
        description: insight.summary,
        image: insight.heroImage.startsWith('http')
          ? insight.heroImage
          : `https://www.mbsproperties.co${insight.heroImage}`,
        datePublished: insight.publishedAt,
        articleSection: insight.category,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `https://www.mbsproperties.co/insights/${insight.slug}`,
        },
        author: {
          '@type': 'Person',
          name: contactDetails.founderAndCeo,
          jobTitle: contactDetails.founderTitle,
        },
        publisher: {
          '@id': 'https://www.mbsproperties.co/#organization',
          '@type': 'Organization',
          name: legalCredentials.legalEntityName,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.mbsproperties.co' },
          { '@type': 'ListItem', position: 2, name: 'Insights', item: 'https://www.mbsproperties.co/insights' },
          {
            '@type': 'ListItem',
            position: 3,
            name: insight.title,
            item: `https://www.mbsproperties.co/insights/${insight.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <article className="bg-ivory dark:bg-[#071522] transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Top Editorial Header */}
      <header className="pt-28 pb-12 sm:pt-36 sm:pb-16 bg-gradient-to-b from-[#EFECE4] via-[#F4F1EA] to-[#F7F5EF] dark:from-[#06121D] dark:via-[#071522] dark:to-[#0B1F33] text-navy dark:text-ivory border-b border-black/[0.06] dark:border-gold/15">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-navy/60 dark:text-white/50 mb-5">
            <Link href="/" className="hover:text-gold-700 dark:hover:text-gold transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3 h-3 text-gold-600 dark:text-gold/60" />
            <Link href="/insights" className="hover:text-gold-700 dark:hover:text-gold transition-colors">
              Insights
            </Link>
            <ChevronRight className="w-3 h-3 text-gold-600 dark:text-gold/60" />
            <span className="text-navy/85 dark:text-white/85 font-medium truncate max-w-[260px] sm:max-w-md">
              {insight.category}
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded bg-gold/15 border border-gold/40 text-gold-700 dark:text-gold text-xs font-bold uppercase tracking-wider">
              {insight.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-neutral-600 dark:text-white/60">
              <Clock className="w-3.5 h-3.5 text-gold" />
              {insight.readTime}
            </span>
            <span className="text-xs text-neutral-400">•</span>
            <span className="text-xs text-neutral-600 dark:text-white/60">{insight.publishedAt}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy dark:text-ivory font-manrope leading-[1.15]">
            {insight.title}
          </h1>

          <p className="mt-4 text-sm sm:text-base text-neutral-700 dark:text-white/75 font-light leading-relaxed">
            {insight.summary}
          </p>

          <div className="mt-6 pt-5 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div>
              <p className="font-bold text-navy dark:text-ivory">
                Prepared by {contactDetails.founderAndCeo} — {contactDetails.founderTitle}
              </p>
              <p className="text-neutral-500 dark:text-white/55 mt-0.5">
                {legalCredentials.legalEntityName} (SECP CUIN: {legalCredentials.secpCuin} • FBR NTN &amp; DNFBP: {legalCredentials.fbrNtn})
              </p>
            </div>
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-700 dark:text-gold hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Advisory Briefings</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Article Body */}
      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Hero Visual */}
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 shadow-xl bg-navy-950">
            <Image
              src={insight.heroImage}
              alt={insight.title}
              fill
              unoptimized={insight.heroImage.startsWith('/')}
              quality={100}
              className="object-cover object-center"
              priority
            />
          </div>

          {/* Key Takeaways Box */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0B1F33] border border-gold/35 shadow-sm">
            <h2 className="text-sm uppercase tracking-[0.2em] font-extrabold text-gold mb-4 flex items-center gap-2">
              <BookmarkCheck className="w-4 h-4" />
              <span>Executive Takeaways</span>
            </h2>
            <ul className="space-y-3">
              {insight.keyTakeaways.map((point, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700 dark:text-white/85 leading-relaxed"
                >
                  <span className="w-5 h-5 rounded-full bg-gold/15 border border-gold/40 text-gold text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {index + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Detailed Advisory Analysis */}
          <div className="space-y-5 text-sm sm:text-base text-neutral-800 dark:text-white/85 leading-relaxed font-light">
            {insight.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Statutory Verification & Direct Hub Navigation */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0B1F33] text-white border border-gold/40 shadow-xl space-y-5">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-gold shrink-0 mt-0.5" />
              <div>
                <h2 className="text-base sm:text-lg font-extrabold font-manrope text-white">
                  Verify MBS Properties &amp; Explore Authorized Portfolios
                </h2>
                <p className="text-xs text-white/75 mt-1 leading-relaxed">
                  {legalCredentials.legalEntityName} — SECP CUIN {legalCredentials.secpCuin} • FBR NTN &amp; DNFBP Broker Reg #{legalCredentials.dnfbpRegNo}. Registered HQ: {legalCredentials.registeredAddress}.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/etihad-town"
                className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-gold hover:text-navy-950 text-xs font-semibold transition-colors border border-white/15"
              >
                Etihad Town (Phases 1–5) →
              </Link>
              <Link
                href="/urban-city-lahore"
                className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-gold hover:text-navy-950 text-xs font-semibold transition-colors border border-white/15"
              >
                Urban City &amp; Commercial Vista →
              </Link>
              <Link
                href="/abs-developers"
                className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-gold hover:text-navy-950 text-xs font-semibold transition-colors border border-white/15"
              >
                ABS Developers (Burj Quaid &amp; Pearl One) →
              </Link>
              <Link
                href="/commercial"
                className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-gold hover:text-navy-950 text-xs font-semibold transition-colors border border-white/15"
              >
                Lahore Commercial Portfolio →
              </Link>
              <Link
                href="/credentials"
                className="px-3.5 py-2 rounded-lg bg-gold/20 text-gold hover:bg-gold hover:text-navy-950 text-xs font-bold transition-colors border border-gold/40"
              >
                SECP &amp; FBR Verification →
              </Link>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/${contactDetails.whatsappNumber}?text=${encodeURIComponent(`Hello MBS Properties, I read your briefing "${insight.title}" and would like official allocation guidance.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-gold hover:bg-gold-400 text-navy-950 text-xs font-extrabold uppercase tracking-wider transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Consult on WhatsApp</span>
              </a>
              <a
                href={`tel:${contactDetails.companyMobile}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 transition-all"
              >
                <Phone className="w-4 h-4 text-gold" />
                <span>Call {contactDetails.companyMobileDisplay}</span>
              </a>
            </div>
          </div>

          {/* Related Briefings */}
          <div className="pt-6 border-t border-black/10 dark:border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg sm:text-xl font-extrabold text-navy dark:text-ivory font-manrope flex items-center gap-2">
                <Building2 className="w-4 h-4 text-gold" />
                <span>More Advisory Research</span>
              </h2>
              <Link
                href="/insights"
                className="text-xs font-bold uppercase tracking-wider text-gold-700 dark:text-gold hover:underline"
              >
                View All →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedInsights.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/insights/${rel.slug}`}
                  className="p-4 rounded-xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10 hover:border-gold transition-colors flex flex-col justify-between group"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-gold block mb-1.5">
                      {rel.category}
                    </span>
                    <h3 className="text-sm font-bold text-navy dark:text-ivory group-hover:text-gold transition-colors line-clamp-2">
                      {rel.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-neutral-500 dark:text-white/60 group-hover:text-gold">
                    <span>Read Guide</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
