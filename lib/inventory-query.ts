import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';
import { InventoryListing, InventoryStatus } from '@/types/inventory';

export const INVENTORY_PAGE_SIZE = 20;

export interface InventoryQueryOptions {
  page?: number;
  searchQuery?: string;
  society?: string;
  listingType?: string;
  category?: string;
  includeSold?: boolean;
  sortBy?: 'featured' | 'newest' | 'price-asc' | 'price-desc';
  adminStatusFilter?: 'All' | InventoryStatus;
  adminMode?: boolean;
}

export interface PaginatedInventoryResult {
  items: InventoryListing[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  error: string | null;
}

function sanitizePostgrestTerm(raw: string): string {
  return raw.replace(/[%_(),]/g, ' ').replace(/\s+/g, ' ').trim();
}

/**
 * Queries a single 20-record slice of `inventory_listings` directly from Supabase
 * using `.range(from, to)` and `{ count: 'exact' }` so large datasets never bloat payloads.
 */
export async function fetchPaginatedInventory(
  options: InventoryQueryOptions = {}
): Promise<PaginatedInventoryResult> {
  const pageSize = INVENTORY_PAGE_SIZE;
  const safePage = Math.max(1, Math.floor(options.page ?? 1));

  if (!isSupabaseConfigured()) {
    return {
      items: [],
      totalCount: 0,
      page: safePage,
      pageSize,
      totalPages: 1,
      error: null,
    };
  }

  const from = (safePage - 1) * pageSize;
  const to = from + pageSize - 1;

  try {
    const supabase = getSupabaseClient();
    let query = supabase.from('inventory_listings').select('*', { count: 'exact' });

    if (options.adminMode) {
      if (options.adminStatusFilter && options.adminStatusFilter !== 'All') {
        query = query.eq('status', options.adminStatusFilter);
      }
    } else {
      if (options.includeSold) {
        query = query.neq('status', 'Hidden');
      } else {
        query = query.in('status', ['Available', 'Under Offer']);
      }
      if (options.society && options.society !== 'All') {
        query = query.eq('project_or_society', options.society);
      }
      if (options.listingType && options.listingType !== 'All') {
        query = query.eq('listing_type', options.listingType);
      }
      if (options.category && options.category !== 'All') {
        query = query.eq('property_category', options.category);
      }
    }

    const q = options.searchQuery ? sanitizePostgrestTerm(options.searchQuery) : '';
    if (q) {
      query = query.or(
        `title.ilike.%${q}%,project_or_society.ilike.%${q}%,phase_or_sector.ilike.%${q}%,area_size.ilike.%${q}%,location_address.ilike.%${q}%,price_display.ilike.%${q}%`
      );
    }

    const sortBy = options.adminMode ? 'newest' : options.sortBy ?? 'featured';
    if (sortBy === 'featured') {
      query = query.order('is_featured', { ascending: false }).order('created_at', { ascending: false });
    } else if (sortBy === 'newest') {
      query = query.order('created_at', { ascending: false });
    } else if (sortBy === 'price-asc') {
      query = query
        .order('price_pkr', { ascending: true, nullsFirst: false })
        .order('created_at', { ascending: false });
    } else if (sortBy === 'price-desc') {
      query = query
        .order('price_pkr', { ascending: false, nullsFirst: false })
        .order('created_at', { ascending: false });
    }

    const { data, count, error } = await query.range(from, to);

    if (error) {
      return {
        items: [],
        totalCount: 0,
        page: safePage,
        pageSize,
        totalPages: 1,
        error: error.message,
      };
    }

    const totalCount = count ?? (data?.length ?? 0);
    const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

    return {
      items: (data ?? []) as InventoryListing[],
      totalCount,
      page: Math.min(safePage, totalPages),
      pageSize,
      totalPages,
      error: null,
    };
  } catch (err) {
    return {
      items: [],
      totalCount: 0,
      page: safePage,
      pageSize,
      totalPages: 1,
      error: err instanceof Error ? err.message : 'Unable to load listings',
    };
  }
}
