import React from 'react';
import type { Metadata } from 'next';
import { unstable_noStore as noStore } from 'next/cache';
import { PageHeader } from '@/components/hero/PageHeader';
import { InventoryShowcase } from '@/components/inventory/InventoryShowcase';
import { fetchPaginatedInventory, INVENTORY_PAGE_SIZE } from '@/lib/inventory-query';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';
import { INVENTORY_SOCIETIES } from '@/types/inventory';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Verified Inventory (Buy & Sell Property Lahore) | MBS Properties',
  description:
    'Official Authorized Partners of ABS Developers, Etihad Town, and Urban City Lahore — plus curated general buy, sell, and resale property inventory across DHA, Bahria Town & Lahore via SECP & FBR registered MBS Properties.',
  keywords: [
    'Lahore Property Buy Sell',
    'MBS Properties Inventory',
    'Etihad Town Resale Plots',
    'Urban City Lahore Files For Sale',
    'ABS Developers Resale Units',
    'Verified Real Estate Inventory Lahore',
  ],
  alternates: {
    canonical: 'https://www.mbsproperties.co/inventory',
  },
  openGraph: {
    title: 'Verified Buy, Sell & Resale Inventory | MBS Properties',
    description:
      'Live vetted properties, resale plots, commercial plazas, and developer files curated by SECP & FBR registered MBS Properties.',
    url: 'https://www.mbsproperties.co/inventory',
    images: [{ url: '/hero/weather-sky.jpg', width: 1376, height: 768, alt: 'MBS Properties Verified Inventory' }],
  },
};

async function fetchAvailableSocieties(): Promise<string[]> {
  noStore();
  const base = new Set<string>(INVENTORY_SOCIETIES);
  if (!isSupabaseConfigured()) return Array.from(base);

  try {
    const supabase = getSupabaseClient();
    const { data } = await supabase
      .from('inventory_listings')
      .select('project_or_society')
      .neq('status', 'Hidden')
      .limit(200);

    (data ?? []).forEach((row) => {
      if (row.project_or_society) base.add(row.project_or_society);
    });
  } catch {
    // Keep default preset society list
  }

  return Array.from(base);
}

export default async function InventoryPage({
  searchParams,
}: {
  searchParams?: { page?: string };
}) {
  const initialPage = Math.max(1, Number.parseInt(searchParams?.page || '1', 10) || 1);

  const [initialResult, societyOptions] = await Promise.all([
    fetchPaginatedInventory({
      page: initialPage,
      sortBy: 'featured',
      includeSold: false,
    }),
    fetchAvailableSocieties(),
  ]);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'MBS Properties Verified Buy, Sell & Resale Inventory',
    url: 'https://www.mbsproperties.co/inventory',
    description:
      'Verified residential plots, commercial plazas, apartments, and resale files curated by MBS PROPERTIES (PRIVATE) LIMITED.',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <PageHeader
        category="Authorized Partners & General Buy / Sell Inventory"
        title="Curated Property Inventory"
        description="We are Official Authorized Partners of ABS Developers, Etihad Town, and Urban City Lahore — alongside curated general buy, sell, and resale inventory available across DHA, Bahria Town, and prime Lahore corridors, backed by SECP & FBR verified due diligence."
        breadcrumbs={[{ label: 'Inventory' }]}
      />

      <section className="py-12 sm:py-16 bg-ivory dark:bg-[#071522] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InventoryShowcase
            initialResult={initialResult}
            societyOptions={societyOptions}
            pageSize={INVENTORY_PAGE_SIZE}
          />
        </div>
      </section>
    </>
  );
}
