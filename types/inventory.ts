export type ListingType =
  | 'For Sale'
  | 'Resale File'
  | 'Urgent Sale'
  | 'Commercial'
  | 'Rental / Yield';

export type PropertyCategory =
  | 'Residential Plot'
  | 'Commercial Plot'
  | 'Apartment / Suite'
  | 'House / Villa'
  | 'Shop / Plaza'
  | 'Office Space'
  | 'File / Allocation';

export type InventoryStatus = 'Available' | 'Under Offer' | 'Sold' | 'Hidden';

export interface InventoryListing {
  id: string;
  slug: string;
  title: string;
  listing_type: ListingType;
  property_category: PropertyCategory;
  project_or_society: string;
  phase_or_sector: string | null;
  city: string;
  location_address: string | null;
  area_size: string;
  dimensions: string | null;
  price_pkr: number | null;
  price_display: string;
  payment_terms: string;
  possession_status: string;
  status: InventoryStatus;
  is_featured: boolean;
  highlights: string[];
  description: string | null;
  cover_image: string | null;
  images: string[];
  video_url: string | null;
  contact_agent: string;
  whatsapp_number: string;
  created_at: string;
  updated_at: string;
}

export const LISTING_TYPES: ListingType[] = [
  'For Sale',
  'Resale File',
  'Urgent Sale',
  'Commercial',
  'Rental / Yield',
];

export const PROPERTY_CATEGORIES: PropertyCategory[] = [
  'Residential Plot',
  'Commercial Plot',
  'Apartment / Suite',
  'House / Villa',
  'Shop / Plaza',
  'Office Space',
  'File / Allocation',
];

export const INVENTORY_STATUSES: InventoryStatus[] = [
  'Available',
  'Under Offer',
  'Sold',
  'Hidden',
];

export const INVENTORY_SOCIETIES = [
  'Etihad Town',
  'Urban City Lahore',
  'ABS Developers',
  'DHA Lahore',
  'Bahria Town Lahore',
  'Gulberg / Central Lahore',
  'Other Approved Project',
];
