import { NavLink } from '@/types';

export const primaryNavLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Inventory', href: '/inventory' },
  { label: 'Commercial', href: '/commercial' },
  { label: 'Authorized Partners', href: '/abs-developers' },
  { label: 'Investment', href: '/investment' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

export const internationalDesks = [
  {
    region: 'Principal Advisory Office',
    city: 'Lahore, Pakistan',
    address: 'Lavandus Block, Bahria Town, Lahore, Punjab, Pakistan',
    contact: '+92 320 7000699',
    type: 'Headquarters & Advisory Center',
  },
  {
    region: 'Overseas Pakistani Private Client Desk',
    city: 'Global Remote Concierge (GCC, UK, North America)',
    address: 'Dedicated Virtual Video Consultation & Title Verification Facility',
    contact: '+92 320 7000699',
    type: 'Non-Resident Advisory Service',
  },
];

export interface OfficeLocation {
  id: string;
  name: string;
  badge: string;
  district: string;
  address: string;
  landmarks: string;
  idealFor: string;
  timing: string;
  contactNumber: string;
  contactDisplay: string;
  whatsappMessage: string;
  mapX: number; // percentage on stylized map (0-100)
  mapY: number; // percentage on stylized map (0-100)
  googleMapsQuery: string;
}

export const lahoreOfficeLocations: OfficeLocation[] = [
  {
    id: 'dha-raya',
    name: 'DHA Raya Phase 6 Commercial',
    badge: 'Executive Corporate Desk',
    district: 'Raya Commercial Market • DHA Phase 6',
    address: 'Commercial Market, Defence Raya Golf Resort, DHA Phase 6, Lahore',
    landmarks: 'Raya Commercial Market, Defence Raya Golf & Country Club, DHA Phase 6',
    idealFor: 'High-Net-Worth Investors, Overseas Client Meetings & Commercial Mandates',
    timing: '10:00 AM – 7:00 PM (Mon – Sat)',
    contactNumber: '+923207000699',
    contactDisplay: '+92 320 7000699',
    whatsappMessage: 'Hello MBS Properties, I would like to schedule an advisory meeting at your DHA Raya Commercial Market Phase 6 Office.',
    mapX: 80,
    mapY: 34,
    googleMapsQuery: 'Raya Commercial Market DHA Phase 6 Lahore',
  },
  {
    id: 'etihad-town',
    name: 'Etihad Town Phase 2',
    badge: 'LDA Project Advisory Office',
    district: 'Etihad Town Phase 2 • Lahore',
    address: 'Etihad Town Phase 2 Commercial Boulevard, Main Raiwind Road Corridor, Lahore',
    landmarks: 'Etihad Town Phase 2 Main Entrance & Ring Road SL-3 Interchange',
    idealFor: '100% LDA-Approved Residential & Commercial Plot Allotments',
    timing: '10:00 AM – 7:00 PM (Mon – Sat)',
    contactNumber: '+923207000699',
    contactDisplay: '+92 320 7000699',
    whatsappMessage: 'Hello MBS Properties, I would like to visit your Etihad Town Phase 2 Office for on-ground project inspection.',
    mapX: 40,
    mapY: 64,
    googleMapsQuery: 'Etihad Town Phase 2 Lahore',
  },
  {
    id: 'nishtar-colony',
    name: 'Nishtar Colony, Ferozepur Road',
    badge: 'Central Arterial Liaison Desk',
    district: '499 Bilal Block • Ferozepur Road',
    address: '499 Bilal Block, Nishtar Colony, Main Ferozepur Road, Lahore',
    landmarks: '499 Bilal Block, Adjacent to Nishtar Colony Metro Bus Station, Ferozepur Road',
    idealFor: 'Central City Accessibility, Rapid File Verification & Primary Client Intake',
    timing: '10:00 AM – 7:00 PM (Mon – Sat)',
    contactNumber: '+923207000699',
    contactDisplay: '+92 320 7000699',
    whatsappMessage: 'Hello MBS Properties, I would like to visit your Nishtar Colony Office (499 Bilal Block, Ferozepur Road) for file verification.',
    mapX: 60,
    mapY: 48,
    googleMapsQuery: '499 Bilal Block Nishtar Colony Ferozepur Road Lahore',
  },
  {
    id: 'bahria-town',
    name: 'Bahria Town Lahore',
    badge: 'Flagship Branch Desk',
    district: 'Lavandus Block, Bahria Town',
    address: 'Lavandus Block, Bahria Town, Lahore',
    landmarks: 'Lavandus Block, Bahria Town Lahore',
    idealFor: 'ABS Skyscraper Allocations, Burj Quaid & Luxury High-Rise Verification',
    timing: '10:00 AM – 7:00 PM (Mon – Sat)',
    contactNumber: '+923207000699',
    contactDisplay: '+92 320 7000699',
    whatsappMessage: 'Hello MBS Properties, I would like to visit your Lavandus Block, Bahria Town Office to inspect ABS Developers and Burj Quaid inventory.',
    mapX: 24,
    mapY: 78,
    googleMapsQuery: 'Lavandus Block Bahria Town Lahore',
  },
];

export const legalCredentials = {
  legalEntityName: 'MBS PROPERTIES (PRIVATE) LIMITED',
  companyType: 'Private Limited Company (Limited by Shares)',
  statute: 'Companies Act, 2017 (XIX of 2017) — Section 16',
  secpCuin: '0357295',
  incorporationDate: '2026-09-21',
  incorporationDateDisplay: '21 September 2026',
  secpVerificationUrl: 'https://leap.secp.gov.pk/#/verify-company-info/0357295',
  fbrNtn: 'K023680',
  fbrRegistrationDate: '2026-09-21',
  fbrRegistrationDateDisplay: '21 September 2026',
  fbrTaxOffice: 'CTO Lahore',
  dnfbpRegNo: 'K023680',
  dnfbpRegDate: '2026-10-19',
  dnfbpRegDateDisplay: '19 October 2026',
  dnfbpActivity: 'Property Dealer or Broker',
  dnfbpAuthority: 'Directorate General of DNFBPs, Federal Board of Revenue (FBR) — AML/CFT Compliance (Anti Money Laundering Act, 2010)',
  registeredAddress: '499 Bilal Block, Nishtar Colony, Main Ferozepur Road, Lahore, Pakistan',
};

export const contactDetails = {
  brandName: 'MBS PROPERTIES',
  legalName: 'MBS PROPERTIES (PRIVATE) LIMITED',
  tagline: 'REAL ESTATE • INVESTMENT • ADVISORY',
  founderAndCeo: 'Zulnurain Mustafa',
  founderTitle: 'Founder & CEO',
  // Zulnurain — no mobile shown publicly; WhatsApp routes to company line
  phonePrimary: '+923207000699',
  phoneDisplay: '+92 320 7000699',
  whatsappNumber: '923207000699',
  whatsappDisplay: '+92 320 7000699',
  // Company / Main Lines
  companyWhatsapp: '923207000699',
  companyWhatsappDisplay: '+92 320 7000699',
  companyMobile: '+923207000699',
  companyMobileDisplay: '+92 320 7000699',
  landline: '042-36438442',
  landlineDisplay: '042-36438442',
  // Partner & Co-Founder
  partnerName: 'Mian Qasim',
  partnerTitle: 'Partner & Co-Founder',
  partnerPhonePrimary: '+923207000691',
  partnerPhoneDisplay: '+92 320 7000691',
  partnerWhatsappNumber: '923207000691',
  partnerWhatsappDisplay: '+92 320 7000691',
  email: 'info@mbsproperties.co',
  website: 'www.mbsproperties.co',
  websiteUrl: 'https://www.mbsproperties.co',
  location: 'Lahore, Pakistan',
  partnerStatus: 'Authorized Partner of ABS Developers',
  authorizedSocieties: 'Authorized Partner: ABS Developers • Urban City Lahore • Etihad Town',
  coreValues: 'TRUST • INVESTMENT • GROWTH',
  workingHours: 'Mon - Sat: 10:00 AM - 07:00 PM PKT',
  // Founder memberships / credentials
  founderMembership: 'Member, Lahore Chamber of Commerce • Member, Pakistan Youth Parliament',
  founderChamberMembership: 'Member, Lahore Chamber of Commerce & Industry (LCCI)',
  founderYouthParliament: 'Member, Pakistan Youth Parliament',
};

export const socialLinks = [
  {
    name: 'LinkedIn',
    platform: 'linkedin',
    handle: 'mbsproperties-official',
    url: 'https://www.linkedin.com/company/mbsproperties-official',
    description: 'Corporate disclosures, market reports & executive analysis',
    ariaLabel: 'Connect with MBS Properties on LinkedIn',
  },
  {
    name: 'Instagram',
    platform: 'instagram',
    handle: '@mbsproperties.official',
    url: 'https://www.instagram.com/mbsproperties.official/',
    description: 'Visual portfolios, on-ground architecture & project stories',
    ariaLabel: 'Follow MBS Properties on Instagram',
  },
  {
    name: 'TikTok',
    platform: 'tiktok',
    handle: '@mbsproperties.official',
    url: 'https://www.tiktok.com/@mbsproperties.official',
    description: 'Live construction updates, walk-through reels & site tours',
    ariaLabel: 'Watch MBS Properties on TikTok',
  },
  {
    name: 'Facebook',
    platform: 'facebook',
    handle: '@mbsproperties.officials',
    url: 'https://www.facebook.com/mbsproperties.officials/',
    description: 'Community briefings, event coverage & developmental milestones',
    ariaLabel: 'Join MBS Properties on Facebook',
  },
  {
    name: 'YouTube',
    platform: 'youtube',
    handle: '@MBSPropertiesPvtLimited',
    url: 'https://www.youtube.com/@MBSPropertiesPvtLimited',
    description: 'On-ground site tours, payment plan briefings & project walkthroughs',
    ariaLabel: 'Watch MBS Properties on YouTube',
  },
  {
    name: 'X (Twitter)',
    platform: 'x',
    handle: '@mbspropertiesco',
    url: 'https://x.com/mbspropertiesco',
    description: 'Market updates, development milestones & investment alerts',
    ariaLabel: 'Follow MBS Properties on X',
  },
];
