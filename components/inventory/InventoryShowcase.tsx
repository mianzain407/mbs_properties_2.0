'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Filter,
  Layers,
  Loader2,
  MapPin,
  MessageSquare,
  Search,
  ShieldCheck,
  Sparkles,
  Tag,
} from 'lucide-react';
import { contactDetails, legalCredentials } from '@/data/navigation';
import {
  fetchPaginatedInventory,
  INVENTORY_PAGE_SIZE,
  PaginatedInventoryResult,
} from '@/lib/inventory-query';
import { PaginationBar } from '@/components/inventory/PaginationBar';
import {
  InventoryListing,
  InventoryStatus,
  LISTING_TYPES,
  PROPERTY_CATEGORIES,
} from '@/types/inventory';

interface InventoryShowcaseProps {
  initialResult: PaginatedInventoryResult;
  societyOptions: string[];
  pageSize?: number;
}

const STATUS_BADGE_MAP: Record<InventoryStatus, string> = {
  Available: 'bg-emerald-500/90 text-white border-emerald-400/50',
  'Under Offer': 'bg-amber-500/90 text-navy-950 border-amber-300/60',
  Sold: 'bg-slate-700/95 text-white border-white/20',
  Hidden: 'bg-rose-900/90 text-white border-rose-500/40',
};

/**
 * Interactive public showcase for MBS Properties Buy / Sell & Resale Inventory.
 * Queries Supabase with true 20-record database range pagination so large inventories stay fast.
 */
export function InventoryShowcase({
  initialResult,
  societyOptions,
  pageSize = INVENTORY_PAGE_SIZE,
}: InventoryShowcaseProps) {
  const [result, setResult] = useState<PaginatedInventoryResult>(initialResult);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(initialResult.page);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedSociety, setSelectedSociety] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [includeSold, setIncludeSold] = useState(false);
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'price-asc' | 'price-desc'>('featured');

  const topContainerRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);

  // Debounce search text cleanly so rapid typing doesn't spam Supabase
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 280);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const loadPage = useCallback(
    async (targetPage: number) => {
      setLoading(true);
      const next = await fetchPaginatedInventory({
        page: targetPage,
        searchQuery: debouncedSearch,
        society: selectedSociety,
        listingType: selectedType,
        category: selectedCategory,
        includeSold,
        sortBy,
      });
      setResult(next);
      setLoading(false);
    },
    [debouncedSearch, selectedSociety, selectedType, selectedCategory, includeSold, sortBy]
  );

  // Always sync page 1 on mount + re-fetch whenever filters or page change
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      loadPage(initialResult.page);
      return;
    }
    loadPage(page);
  }, [page, loadPage, initialResult.page]);

  const societies = useMemo(() => {
    const merged = new Set<string>(societyOptions);
    result.items.forEach((item) => {
      if (item.project_or_society) merged.add(item.project_or_society);
    });
    return ['All', ...Array.from(merged)];
  }, [societyOptions, result.items]);

  const handleFilterChange = (updater: () => void) => {
    updater();
    setPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    if (topContainerRef.current) {
      topContainerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setDebouncedSearch('');
    setSelectedSociety('All');
    setSelectedType('All');
    setSelectedCategory('All');
    setIncludeSold(false);
    setSortBy('featured');
    setPage(1);
  };

  const getPrimaryPhoto = (item: InventoryListing): string | undefined => {
    if (item.cover_image && item.cover_image.trim()) return item.cover_image;
    return item.images?.find((u) => Boolean(u && u.trim()));
  };

  const hasActiveFilters =
    Boolean(debouncedSearch.trim()) ||
    selectedSociety !== 'All' ||
    selectedType !== 'All' ||
    selectedCategory !== 'All' ||
    includeSold;

  return (
    <div ref={topContainerRef} className="space-y-8 scroll-mt-24">
      {/* Filter Controls Card */}
      <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0B1F33] border border-black/10 dark:border-gold/25 shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row gap-3 lg:items-center justify-between">
          <div className="relative flex-1 max-w-xl">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search plot size, society, phase (e.g. Etihad Phase 5, 10 Marla, Burj Quaid)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/10 dark:border-white/10 text-xs sm:text-sm text-navy dark:text-ivory focus:outline-none focus:border-gold transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Filter by Project or Society"
              value={selectedSociety}
              onChange={(e) => handleFilterChange(() => setSelectedSociety(e.target.value))}
              className="px-3 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/10 dark:border-white/10 text-xs font-semibold text-navy dark:text-ivory focus:outline-none focus:border-gold"
            >
              {societies.map((soc) => (
                <option key={soc} value={soc}>
                  {soc === 'All' ? 'All Societies / Projects' : soc}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by Property Category"
              value={selectedCategory}
              onChange={(e) => handleFilterChange(() => setSelectedCategory(e.target.value))}
              className="px-3 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/10 dark:border-white/10 text-xs font-semibold text-navy dark:text-ivory focus:outline-none focus:border-gold"
            >
              <option value="All">All Categories</option>
              {PROPERTY_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <select
              aria-label="Sort inventory"
              value={sortBy}
              onChange={(e) =>
                handleFilterChange(() => setSortBy(e.target.value as typeof sortBy))
              }
              className="px-3 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#06121F] border border-black/10 dark:border-white/10 text-xs font-semibold text-navy dark:text-ivory focus:outline-none focus:border-gold"
            >
              <option value="featured">Featured First</option>
              <option value="newest">Newest Added</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-black/8 dark:border-white/10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-neutral-500 dark:text-white/50 mr-1">
              <Filter className="w-3.5 h-3.5 text-gold" />
              Type:
            </span>
            {['All', ...LISTING_TYPES].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => handleFilterChange(() => setSelectedType(type))}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all ${
                  selectedType === type
                    ? 'bg-navy text-ivory dark:bg-gold dark:text-navy-950 shadow-xs'
                    : 'bg-black/[0.04] dark:bg-white/5 text-neutral-600 dark:text-white/75 hover:border-gold border border-transparent'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs">
            <label className="inline-flex items-center gap-2 cursor-pointer text-neutral-600 dark:text-white/70 font-medium">
              <input
                type="checkbox"
                checked={includeSold}
                onChange={(e) => handleFilterChange(() => setIncludeSold(e.target.checked))}
                className="rounded border-gold text-gold focus:ring-gold"
              />
              <span>Show Sold History</span>
            </label>
            <span className="inline-flex items-center gap-1.5 text-neutral-500 dark:text-white/50 font-mono">
              {loading && <Loader2 className="w-3.5 h-3.5 animate-spin text-gold" />}
              {result.totalCount} total
            </span>
          </div>
        </div>
      </div>

      {/* Listings Grid OR Empty Advisory State */}
      {result.items.length === 0 && !loading ? (
        <div className="p-8 sm:p-12 rounded-2xl bg-white dark:bg-[#0B1F33] border border-gold/30 text-center space-y-5 shadow-sm">
          <div className="w-12 h-12 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center text-gold mx-auto">
            <Building2 className="w-6 h-6" />
          </div>
          <div className="max-w-xl mx-auto space-y-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-navy dark:text-ivory font-manrope">
              {hasActiveFilters
                ? 'No Matching Properties Found'
                : 'Live Verified Resale & Direct Inventory Desk'}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-white/70 leading-relaxed">
              {hasActiveFilters
                ? 'Try clearing one of your search filters or contact our desk directly for off-market inventory in your preferred society.'
                : 'Our team updates direct resale plots, commercial suites, and urgent investor allocations daily. Message our advisory desk on WhatsApp for today’s off-market rate sheet or to list your property for sale.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2.5 rounded-xl bg-black/5 dark:bg-white/10 text-navy dark:text-white text-xs font-bold uppercase tracking-wider border border-black/10 dark:border-white/15"
              >
                Reset All Filters
              </button>
            )}
            <a
              href={`https://wa.me/${contactDetails.whatsappNumber}?text=Assalam-o-Alaikum%20MBS%20Properties%2C%20please%20share%20today%27s%20available%20Buy%2FSell%20inventory%20options.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gold hover:bg-gold-400 text-navy-950 text-xs font-extrabold uppercase tracking-wider shadow-md transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Request Live Inventory List</span>
            </a>
          </div>
        </div>
      ) : (
        <>
          <div
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-opacity duration-200 ${
              loading ? 'opacity-60' : 'opacity-100'
            }`}
          >
            {result.items.map((item) => {
              const primaryPhoto = getPrimaryPhoto(item);
              const detailHref = `/inventory/${item.slug}`;
              const waText = encodeURIComponent(
                `Assalam-o-Alaikum MBS Properties, I am interested in your listing: "${item.title}" (${item.area_size} — ${item.price_display}) [Ref: ${item.slug}].`
              );

              return (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between bg-white dark:bg-[#0B1F33] rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 hover:border-gold/60 shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div>
                    <Link
                      href={detailHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative w-full aspect-[16/10] bg-gradient-to-br from-[#071526] to-[#0E2744] overflow-hidden block"
                    >
                      {primaryPhoto ? (
                        <Image
                          src={primaryPhoto}
                          alt={item.title}
                          fill
                          unoptimized={true}
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white/70">
                          <Building2 className="w-10 h-10 text-gold mb-2" />
                          <span className="text-xs font-bold uppercase tracking-widest text-gold">
                            {item.project_or_society}
                          </span>
                          <span className="text-[11px] text-white/60 mt-0.5">{item.area_size}</span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider border backdrop-blur-sm ${STATUS_BADGE_MAP[item.status]}`}
                        >
                          {item.status}
                        </span>
                        {item.is_featured && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold text-navy-950 text-[10px] font-extrabold uppercase tracking-wider shadow">
                            <Sparkles className="w-3 h-3" />
                            Featured
                          </span>
                        )}
                      </div>

                      <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider font-bold text-gold block">
                            {item.listing_type} • {item.property_category}
                          </span>
                          <p className="text-lg sm:text-xl font-black text-white font-manrope drop-shadow">
                            {item.price_display}
                          </p>
                        </div>
                        <span className="px-2.5 py-1 rounded-lg bg-black/65 backdrop-blur-md text-white text-xs font-bold border border-white/15">
                          {item.area_size}
                        </span>
                      </div>
                    </Link>

                    <div className="p-5 space-y-3">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-gold">
                          {item.project_or_society}
                          {item.phase_or_sector ? ` • ${item.phase_or_sector}` : ''}
                        </p>
                        <Link
                          href={detailHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 block text-base sm:text-lg font-extrabold text-navy dark:text-ivory group-hover:text-gold transition-colors line-clamp-2 font-manrope"
                        >
                          {item.title}
                        </Link>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-neutral-600 dark:text-white/70">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                          <span>{item.location_address || item.city}</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Layers className="w-3.5 h-3.5 text-gold shrink-0" />
                          <span>{item.possession_status}</span>
                        </span>
                      </div>

                      {item.highlights && item.highlights.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {item.highlights.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-black/[0.04] dark:bg-white/5 text-[10px] font-semibold text-neutral-700 dark:text-white/75 border border-black/5 dark:border-white/10"
                            >
                              <CheckCircle2 className="w-2.5 h-2.5 text-gold" />
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-5 py-4 border-t border-black/8 dark:border-white/10 flex items-center gap-2.5">
                    <Link
                      href={detailHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/15 text-navy dark:text-white text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-gold" />
                    </Link>
                    <a
                      href={`https://wa.me/${item.whatsapp_number || contactDetails.whatsappNumber}?text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gold hover:bg-gold-400 text-navy-950 text-xs font-extrabold uppercase tracking-wider transition-colors shadow-xs"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Inquire</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <PaginationBar
            page={result.page}
            pageSize={pageSize}
            totalCount={result.totalCount}
            totalPages={result.totalPages}
            loading={loading}
            onPageChange={handlePageChange}
          />
        </>
      )}

      {/* Seller / "List Your Property" Strip */}
      <div className="p-6 sm:p-10 rounded-2xl bg-gradient-to-br from-[#071526] via-[#0B1F33] to-[#050E19] text-white border border-gold/40 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
            <Tag className="w-3.5 h-3.5" />
            Sell Through Authorized Advisory
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-manrope">
            Have a Plot, File, Apartment or Commercial Plaza to Sell?
          </h2>
          <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
            List your verified Etihad Town, Urban City, ABS Developers, DHA, or Bahria Town inventory with {legalCredentials.legalEntityName} (SECP {legalCredentials.secpCuin} • FBR DNFBP {legalCredentials.dnfbpRegNo}) for vetted local and Overseas Pakistani buyers.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <a
            href={`https://wa.me/${contactDetails.whatsappNumber}?text=Assalam-o-Alaikum%20MBS%20Properties%2C%20I%20want%20to%20list%20my%20property%20for%20sale%20in%20your%20verified%20Inventory.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gold hover:bg-gold-400 text-navy-950 text-xs font-extrabold uppercase tracking-wider shadow-lg transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Submit Property on WhatsApp</span>
          </a>
          <Link
            href="/credentials"
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold uppercase tracking-wider border border-white/15 transition-colors"
          >
            <ShieldCheck className="w-4 h-4 text-gold" />
            <span>Verify MBS Legal Status</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
