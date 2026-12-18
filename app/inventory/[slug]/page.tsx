import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { unstable_noStore as noStore } from 'next/cache';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Layers,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { contactDetails, legalCredentials } from '@/data/navigation';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';
import { InventoryListing } from '@/types/inventory';
import { InventoryDetailGallery } from '@/components/inventory/InventoryDetailGallery';

export const dynamic = 'force-dynamic';

async function fetchListingBySlug(slug: string): Promise<InventoryListing | null> {
  noStore();
  if (!isSupabaseConfigured()) return null;

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from('inventory_listings')
      .select('*')
      .eq('slug', slug)
      .neq('status', 'Hidden')
      .maybeSingle();

    if (error || !data) return null;
    return data as InventoryListing;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const item = await fetchListingBySlug(params.slug);
  if (!item) return { title: 'Property Not Found | MBS Properties' };

  const description =
    item.description?.slice(0, 160) ||
    `${item.title} (${item.area_size} — ${item.price_display}) in ${item.project_or_society}, ${item.city}. Verified listing by MBS Properties.`;

  return {
    title: `${item.title} (${item.price_display}) | MBS Properties Inventory`,
    description,
    alternates: {
      canonical: `https://www.mbsproperties.co/inventory/${item.slug}`,
    },
    openGraph: {
      title: `${item.title} | MBS Properties`,
      description,
      url: `https://www.mbsproperties.co/inventory/${item.slug}`,
      images: item.cover_image ? [{ url: item.cover_image, alt: item.title }] : ['/hero/weather-sky.jpg'],
    },
  };
}

export default async function InventoryItemDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const item = await fetchListingBySlug(params.slug);
  if (!item) {
    notFound();
  }

  const photos = Array.from(
    new Set(
      [item.cover_image, ...(item.images ?? [])].filter((u): u is string => Boolean(u && u.trim()))
    )
  );

  const waText = encodeURIComponent(
    `Assalam-o-Alaikum MBS Properties, please share complete details & transfer terms for "${item.title}" (${item.area_size} — ${item.price_display}) [Ref: ${item.slug}].`
  );

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: item.title,
    description: item.description || `${item.area_size} ${item.property_category} in ${item.project_or_society}`,
    url: `https://www.mbsproperties.co/inventory/${item.slug}`,
    image: photos,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'PKR',
      price: item.price_pkr || item.price_display,
      availability: item.status === 'Sold' ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock',
    },
  };

  return (
    <div className="bg-ivory dark:bg-[#071522] transition-colors min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Top Editorial Header */}
      <section className="pt-28 pb-10 sm:pt-36 sm:pb-12 bg-gradient-to-b from-[#EFECE4] via-[#F4F1EA] to-[#F7F5EF] dark:from-[#06121D] dark:via-[#071522] dark:to-[#0B1F33] text-navy dark:text-ivory border-b border-black/10 dark:border-gold/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-navy/60 dark:text-white/50 mb-5">
            <Link href="/" className="hover:text-gold transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3 h-3 text-gold" />
            <Link href="/inventory" className="hover:text-gold transition-colors">
              Inventory
            </Link>
            <ChevronRight className="w-3 h-3 text-gold" />
            <span className="text-navy/85 dark:text-white/85 font-semibold truncate max-w-[240px] sm:max-w-md">
              {item.title}
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-gold text-navy-950 text-[11px] font-extrabold uppercase tracking-wider">
                  {item.listing_type} • {item.status}
                </span>
                <span className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/10 text-xs font-bold border border-black/10 dark:border-white/15">
                  {item.property_category}
                </span>
                {item.is_featured && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-gold-700 dark:text-gold text-[11px] font-bold uppercase tracking-wider">
                    <Sparkles className="w-3 h-3" />
                    Featured
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-manrope tracking-tight leading-tight">
                {item.title}
              </h1>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-neutral-600 dark:text-white/75">
                <span className="inline-flex items-center gap-1.5 font-semibold text-gold-700 dark:text-gold">
                  {item.project_or_society}
                  {item.phase_or_sector ? ` • ${item.phase_or_sector}` : ''}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-gold" />
                  {item.location_address || item.city}
                </span>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-[#0B1F33] text-white border border-gold/40 shadow-lg shrink-0 min-w-[220px]">
              <span className="text-[10px] uppercase tracking-[0.2em] text-gold font-bold block">
                Demand / Official Price
              </span>
              <p className="text-2xl sm:text-3xl font-black font-manrope mt-0.5 text-white">
                {item.price_display}
              </p>
              <p className="text-xs text-white/70 mt-1">
                {item.area_size} {item.dimensions ? `(${item.dimensions})` : ''}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10 sm:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <InventoryDetailGallery
            title={item.title}
            society={item.project_or_society}
            photos={photos}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Details */}
            <div className="lg:col-span-8 space-y-8 text-navy dark:text-ivory">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                <div className="p-4 rounded-xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10">
                  <span className="text-[10px] uppercase font-bold text-neutral-500 dark:text-white/50 block">Area Size</span>
                  <span className="text-sm font-extrabold mt-0.5 block">{item.area_size}</span>
                </div>
                <div className="p-4 rounded-xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10">
                  <span className="text-[10px] uppercase font-bold text-neutral-500 dark:text-white/50 block">Payment Terms</span>
                  <span className="text-sm font-extrabold mt-0.5 block">{item.payment_terms}</span>
                </div>
                <div className="p-4 rounded-xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10">
                  <span className="text-[10px] uppercase font-bold text-neutral-500 dark:text-white/50 block">Possession</span>
                  <span className="text-sm font-extrabold mt-0.5 block">{item.possession_status}</span>
                </div>
                <div className="p-4 rounded-xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10">
                  <span className="text-[10px] uppercase font-bold text-neutral-500 dark:text-white/50 block">City / Market</span>
                  <span className="text-sm font-extrabold mt-0.5 block">{item.city}</span>
                </div>
              </div>

              {item.description && (
                <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10 space-y-3">
                  <h2 className="text-sm uppercase tracking-[0.2em] font-extrabold text-gold flex items-center gap-2">
                    <Layers className="w-4 h-4" />
                    <span>Property Overview &amp; Terms</span>
                  </h2>
                  <p className="text-sm sm:text-base text-neutral-700 dark:text-white/80 leading-relaxed whitespace-pre-line">
                    {item.description}
                  </p>
                </div>
              )}

              {item.highlights && item.highlights.length > 0 && (
                <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-white/10 space-y-4">
                  <h2 className="text-sm uppercase tracking-[0.2em] font-extrabold text-gold">
                    Key Highlights
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {item.highlights.map((hl) => (
                      <div key={hl} className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-white/85">
                        <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sticky Action Card */}
            <div className="lg:col-span-4 space-y-5">
              <div className="p-6 rounded-2xl bg-[#0B1F33] text-white border border-gold/40 shadow-xl space-y-5 lg:sticky lg:top-24">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-6 h-6 text-gold shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-base font-extrabold font-manrope">
                      Book / Verify This Property
                    </h3>
                    <p className="text-xs text-white/70 mt-1 leading-relaxed">
                      Handled directly by {legalCredentials.legalEntityName} (SECP {legalCredentials.secpCuin} • FBR DNFBP {legalCredentials.dnfbpRegNo}).
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <a
                    href={`https://wa.me/${item.whatsapp_number || contactDetails.whatsappNumber}?text=${waText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gold hover:bg-gold-400 text-navy-950 text-xs font-extrabold uppercase tracking-wider shadow-md transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Inquire on WhatsApp</span>
                  </a>

                  <a
                    href={`tel:${contactDetails.companyMobile}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold uppercase tracking-wider border border-white/15 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-gold" />
                    <span>Call {contactDetails.companyMobileDisplay}</span>
                  </a>

                  {item.video_url && (
                    <a
                      href={item.video_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/5 hover:bg-white/15 text-gold text-xs font-bold uppercase tracking-wider border border-gold/30 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Watch Walkthrough Video</span>
                    </a>
                  )}
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
                  <span>Ref: {item.slug}</span>
                  <Link href="/inventory" className="inline-flex items-center gap-1 text-gold font-bold hover:underline">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>All Inventory</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
