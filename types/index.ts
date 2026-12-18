export type AssetClass =
  | 'Luxury Residential'
  | 'Commercial & Mixed-Use'
  | 'High-Yield Retail'
  | 'Strategic Investment';

export type ProjectStatus =
  | 'Under Construction'
  | 'Handover Phase'
  | 'Private Allocation'
  | 'Delivered'
  | 'Booking Open'
  | 'Newly Launched';

export interface ProjectLocation {
  city: string;
  area: string;
  landmark: string;
  connectivity: string[];
}

export interface ProjectSpecifications {
  totalFloors?: string;
  coveredArea?: string;
  parkingCapacity?: string;
  zoning?: string;
  elevators?: string;
  powerBackup?: string;
  security?: string;
}

export interface PaymentPlanTier {
  unitType: string;
  sizeSqFt: string;
  downPayment: string;
  monthlyInstallment: string;
  semiAnnualOrMilestone?: string;
  possessionAmount?: string;
  totalPrice?: string;
}

export interface ProjectPaymentPlan {
  structure: string;
  downPaymentText: string;
  installmentDuration: string;
  shariahCompliant: boolean;
  ratePerSqFt?: string;
  possessionTerms: string;
  highlights: string[];
  tiers?: PaymentPlanTier[];
}

export interface ProjectTower {
  name: string;
  tagline: string;
  storeys: string;
  height?: string;
  status: string;
  description: string;
  image: string;
  highlights: string[];
  unitTypes: string[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  developer: string;
  partnershipBadge: string;
  location: ProjectLocation;
  assetClass: AssetClass;
  status: ProjectStatus;
  completionYear?: string;
  indicativePriceRange: string;
  heroImage: string;
  gallery: string[];
  overview: string;
  investmentThesis: {
    headline: string;
    points: string[];
  };
  architecturalHighlights: string[];
  specifications: ProjectSpecifications;
  paymentPlan?: ProjectPaymentPlan;
  towers?: ProjectTower[];
  featured: boolean;
}

export interface Insight {
  id: string;
  slug: string;
  title: string;
  category: 'Market Intelligence' | 'Overseas Advisory' | 'Regulatory & Tax' | 'ABS Benchmark';
  summary: string;
  readTime: string;
  publishedAt: string;
  heroImage: string;
  content: string[];
  keyTakeaways: string[];
}

export interface ConsultationRequest {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  assetClass: string;
  capitalBracket: string;
  investorType: 'Overseas Pakistani' | 'Resident HNW' | 'Institutional / Corporate' | 'Family Office';
  message: string;
}

export interface NavLink {
  label: string;
  href: string;
}
