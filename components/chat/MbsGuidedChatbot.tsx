'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  MessageCircle,
  X,
  Send,
  RotateCcw,
  ArrowRight,
  MapPin,
  Phone,
  ExternalLink,
  Sparkles,
  Building2,
  Globe,
  CheckCircle2,
} from 'lucide-react';
import { contactDetails, lahoreOfficeLocations, legalCredentials } from '@/data/navigation';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';
import { InventoryListing } from '@/types/inventory';

interface ChatOption {
  label: string;
  action: string;
}

interface ChatLink {
  label: string;
  href: string;
  external?: boolean;
  newTab?: boolean;
  variant?: 'whatsapp' | 'gold' | 'subtle';
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  bullets?: string[];
  options?: ChatOption[];
  links?: ChatLink[];
}

interface LeadDraft {
  project?: string;
  purpose?: string;
  office?: string;
}

const INITIAL_OPTIONS: ChatOption[] = [
  { label: 'Live Buy / Sell Inventory', action: 'menu_inventory' },
  { label: 'Projects & Payment Plans', action: 'menu_projects' },
  { label: '4 Lahore Offices & Maps', action: 'menu_offices' },
  { label: 'Book Guided Visit / Quote', action: 'start_qualify' },
  { label: 'Overseas Pakistani Desk', action: 'menu_overseas' },
  { label: 'Contact & Leadership', action: 'menu_contact' },
];

function createWelcomeMessage(): ChatMessage {
  return {
    id: 'welcome',
    sender: 'bot',
    text: 'Assalam-o-Alaikum! Welcome to MBS Properties Advisory Concierge. Ask about Etihad Town, Urban City, ABS Developers, or our live Buy/Sell property inventory:',
    options: INITIAL_OPTIONS,
  };
}

function buildWhatsAppUrl(customText: string) {
  return `https://wa.me/${contactDetails.companyWhatsapp}?text=${encodeURIComponent(customText)}`;
}

const SEARCH_STOPWORDS = new Set([
  'i', 'me', 'my', 'want', 'to', 'buy', 'sell', 'show', 'live', 'inventory', 'property', 'properties',
  'available', 'in', 'for', 'sale', 'the', 'a', 'an', 'is', 'any', 'have', 'you', 'give', 'details',
  'price', 'rate', 'please', 'ka', 'ki', 'ke', 'ko', 'hai', 'hain', 'koi', 'chahiye', 'chahye', 'btao',
  'batao', 'dikhao', 'dikhaen', 'karo', 'kya', 'kia',
]);

function matchInventoryListings(query: string, items: InventoryListing[]): InventoryListing[] {
  const tokens = query
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !SEARCH_STOPWORDS.has(t));

  if (tokens.length === 0) return [];

  const scored = items
    .filter((item) => item.status !== 'Hidden' && item.status !== 'Sold')
    .map((item) => {
      const haystack = [
        item.title,
        item.project_or_society,
        item.phase_or_sector || '',
        item.property_category,
        item.listing_type,
        item.area_size,
        item.price_display,
        item.location_address || '',
        item.city,
        item.possession_status,
        ...(item.highlights || []),
        item.description || '',
      ]
        .join(' ')
        .toLowerCase();

      let score = 0;
      for (const token of tokens) {
        if (haystack.includes(token)) score += 1;
      }
      return { item, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.map((s) => s.item);
}

export function MbsGuidedChatbot() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([createWelcomeMessage()]);
  const [input, setInput] = useState('');
  const [leadDraft, setLeadDraft] = useState<LeadDraft>({});
  const [liveInventory, setLiveInventory] = useState<InventoryListing[]>([]);
  const [inventoryLoaded, setInventoryLoaded] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen || !isSupabaseConfigured()) return;

    let cancelled = false;
    const supabase = getSupabaseClient();

    supabase
      .from('inventory_listings')
      .select('*')
      .neq('status', 'Hidden')
      .order('is_featured', { ascending: false })
      .order('created_at', { ascending: false })
      .limit(30)
      .then(({ data, error }) => {
        if (!cancelled && !error && data) {
          setLiveInventory(data as InventoryListing[]);
        }
        if (!cancelled) setInventoryLoaded(true);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const pushConversation = (userText: string | null, botReply: Omit<ChatMessage, 'id' | 'sender'>) => {
    setMessages((prev) => {
      const next = [...prev];
      if (userText) {
        next.push({
          id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          sender: 'user',
          text: userText,
        });
      }
      next.push({
        id: `b_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        sender: 'bot',
        ...botReply,
      });
      return next;
    });
  };

  const handleRestart = () => {
    setLeadDraft({});
    setMessages([createWelcomeMessage()]);
  };

  const handleAction = (action: string, displayLabel?: string) => {
    const label = displayLabel || action;

    if (action === 'main_menu') {
      pushConversation(label, {
        text: 'Please choose an area below or type your question:',
        options: INITIAL_OPTIONS,
      });
      return;
    }

    if (action === 'menu_inventory') {
      const activeItems = liveInventory.filter((item) => item.status !== 'Sold' && item.status !== 'Hidden');

      if (!inventoryLoaded && isSupabaseConfigured()) {
        pushConversation(label, {
          text: 'Syncing live inventory from MBS database — you can open the full Inventory page below or ask for any society/size:',
          links: [
            { label: 'Open Full Live Inventory Page', href: '/inventory', variant: 'gold' },
          ],
          options: INITIAL_OPTIONS,
        });
        return;
      }

      if (activeItems.length === 0) {
        pushConversation(label, {
          text: 'We are Official Authorized Partners of ABS Developers, Etihad Town & Urban City Lahore, and maintain off-market general buy/sell inventory across DHA & Bahria Town. Message our desk for today’s live options or list your property:',
          links: [
            { label: 'Open Live Inventory Page', href: '/inventory', variant: 'gold' },
            {
              label: 'Request Live Stock on WhatsApp',
              href: buildWhatsAppUrl('Hello MBS Properties, please share today’s available Buy/Sell inventory options.'),
              external: true,
              variant: 'whatsapp',
            },
          ],
          options: [
            { label: 'Have a Property to Sell?', action: 'sell_property' },
            { label: '← Main Menu', action: 'main_menu' },
          ],
        });
        return;
      }

      const topItems = activeItems.slice(0, 4);
      pushConversation(label, {
        text: `Showing ${topItems.length} of ${activeItems.length} live verified properties currently available in our Buy / Sell inventory:`,
        bullets: topItems.map(
          (it) =>
            `${it.title} — ${it.area_size} • ${it.price_display} (${it.project_or_society}${it.phase_or_sector ? ` • ${it.phase_or_sector}` : ''}) [${it.status}]`
        ),
        links: [
          ...topItems.map((it) => ({
            label: `View: ${it.title}`,
            href: `/inventory/${it.slug}`,
            newTab: true,
            variant: 'subtle' as const,
          })),
          { label: `Browse All Inventory (${activeItems.length})`, href: '/inventory', variant: 'gold' },
          {
            label: 'Inquire / List Property on WhatsApp',
            href: buildWhatsAppUrl('Hello MBS Properties, I want to inquire about your live Inventory listings.'),
            external: true,
            variant: 'whatsapp',
          },
        ],
        options: [
          { label: 'Have a Property to Sell?', action: 'sell_property' },
          { label: '← Main Menu', action: 'main_menu' },
        ],
      });
      return;
    }

    if (action === 'sell_property') {
      pushConversation(label, {
        text: 'Want to sell your plot, apartment, commercial shop, or file in Lahore? MBS Properties markets vetted listings to local & Overseas Pakistani buyers:',
        bullets: [
          'Etihad Town (Phases 1–5), Urban City Lahore & ABS Developers resale',
          'General Lahore inventory across DHA, Bahria Town & Gulberg',
          'Clean title verification under SECP CUIN 0357295 & FBR DNFBP K023680',
        ],
        links: [
          {
            label: 'Submit Property Details on WhatsApp',
            href: buildWhatsAppUrl('Assalam-o-Alaikum MBS Properties, I want to list my property for sale in your Inventory.'),
            external: true,
            variant: 'whatsapp',
          },
          { label: 'View Live Inventory Page', href: '/inventory', variant: 'subtle' },
        ],
        options: [{ label: '← Main Menu', action: 'main_menu' }],
      });
      return;
    }

    if (action === 'menu_projects') {
      pushConversation(label, {
        text: 'MBS Properties is an Authorized Channel Partner for three premier developers. Select a portfolio:',
        options: [
          { label: 'ABS Developers (Burj Quaid & Pearl One)', action: 'proj_abs' },
          { label: 'Urban City Lahore (City Venture)', action: 'proj_urban' },
          { label: 'Etihad Town Lahore (LDA Approved)', action: 'proj_etihad' },
          { label: 'Commercial Plazas & Retail', action: 'proj_commercial' },
          { label: '← Main Menu', action: 'main_menu' },
        ],
      });
      return;
    }

    if (action === 'proj_abs') {
      pushConversation(label, {
        text: 'ABS Developers flagship portfolio includes Shariah-compliant vertical developments:',
        bullets: [
          'Burj Quaid (82 Storeys, 941 ft — DHA City M-9 Axis): 1 BHK (527 / 871 sq.ft), 2 BHK (1183 / 1747 sq.ft), 3 BHK (1747 sq.ft), 3 & 4 Bed Penthouses',
          'Pearl One Courtyard (Bahria Town Lahore — Tripartite Towers 1, 2 & 3)',
          'Pearl One Tower (Delivered Corporate & Residential Hub)',
          'Pearl One Premium, ABS Central, ABS Mall & Residency, Pearl One Royal',
        ],
        links: [
          { label: 'Explore Burj Quaid', href: '/projects/burj-quaid', variant: 'gold' },
          { label: 'All ABS Projects', href: '/abs-developers', variant: 'subtle' },
          {
            label: 'Get ABS Payment Plan on WhatsApp',
            href: buildWhatsAppUrl('Hello MBS Properties, please share the official ABS Developers payment plans and available allocations.'),
            external: true,
            variant: 'whatsapp',
          },
        ],
        options: [
          { label: 'Book Guided Visit / Quote', action: 'start_qualify' },
          { label: '← Back to Projects', action: 'menu_projects' },
        ],
      });
      return;
    }

    if (action === 'proj_urban') {
      pushConversation(label, {
        text: 'Urban City Lahore is a master-planned smart megacity along Main GT Road & the M-2 / M-11 Motorway corridor:',
        bullets: [
          '4 Master Districts: City Oasis (Lagoons), City Tech (Skyline), City Fest (Retail Promenade) & City Venture',
          'Commercial Vista — flagship 150-ft main boulevard plazas',
          'Flexible 3.5-year payment plans under official developer terms',
        ],
        links: [
          { label: 'Explore Urban City & 4 Districts', href: '/urban-city-lahore', variant: 'gold' },
          { label: 'Commercial Vista Details', href: '/commercial#commercial-vista', variant: 'subtle' },
          {
            label: 'Request Urban City Plan on WhatsApp',
            href: buildWhatsAppUrl('Hello MBS Properties, I would like Urban City Lahore (Oasis/Tech/Fest/Venture) payment plans and Commercial Vista availability.'),
            external: true,
            variant: 'whatsapp',
          },
        ],
        options: [
          { label: 'Book Guided Visit / Quote', action: 'start_qualify' },
          { label: '← Back to Projects', action: 'menu_projects' },
        ],
      });
      return;
    }

    if (action === 'proj_etihad') {
      pushConversation(label, {
        text: 'Etihad Town Lahore delivers 100% LDA-approved gated community living on Main Raiwind Road:',
        bullets: [
          'Phase 5 (Primary Priority) along with Phases 1, 2, 3 & 4 residential and commercial allocations',
          'Immediate possession and verified resale options available',
          'Direct Lahore Ring Road SL-3 interchange connectivity',
        ],
        links: [
          { label: 'Explore Etihad Town (Phases 1–5)', href: '/etihad-town', variant: 'gold' },
          { label: 'Full Project Profile', href: '/projects/etihad-town-lahore', variant: 'subtle' },
          {
            label: 'Ask About Etihad Town on WhatsApp',
            href: buildWhatsAppUrl('Hello MBS Properties, please share latest options and prices in Etihad Town Lahore (Phase 5 & Phases 1-4).'),
            external: true,
            variant: 'whatsapp',
          },
        ],
        options: [
          { label: 'Book Guided Visit / Quote', action: 'start_qualify' },
          { label: '← Back to Projects', action: 'menu_projects' },
        ],
      });
      return;
    }

    if (action === 'proj_commercial') {
      pushConversation(label, {
        text: 'Our Commercial Real Estate Desk covers high-yield retail & corporate spaces across Lahore:',
        bullets: [
          'Commercial Vista (Urban City Lahore Main Boulevard)',
          'Etihad Town Commercial Boulevard',
          'ABS Developers Commercial Podiums & Corporate Suites',
        ],
        links: [
          { label: 'Explore Commercial Portfolio', href: '/commercial', variant: 'gold' },
          {
            label: 'Consult Commercial Desk',
            href: buildWhatsAppUrl('Hello MBS Properties, I am interested in commercial real estate allocations in Lahore.'),
            external: true,
            variant: 'whatsapp',
          },
        ],
        options: [{ label: '← Main Menu', action: 'main_menu' }],
      });
      return;
    }

    if (action === 'menu_offices') {
      pushConversation(label, {
        text: 'You can visit any of our 4 Lahore offices (Mon – Sat, 10:00 AM – 7:00 PM). Tap any office for Google Maps:',
        bullets: lahoreOfficeLocations.map((o) => `${o.name}: ${o.address}`),
        links: lahoreOfficeLocations.map((o) => ({
          label: `Map: ${o.name}`,
          href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.googleMapsQuery)}`,
          external: true,
          variant: 'subtle' as const,
        })),
        options: [
          { label: 'Book Office Meeting', action: 'start_qualify' },
          { label: '← Main Menu', action: 'main_menu' },
        ],
      });
      return;
    }

    if (action === 'menu_overseas') {
      pushConversation(label, {
        text: 'Overseas Pakistani Private Client Desk (GCC, UK, Europe & North America):',
        bullets: [
          '1-on-1 Live Video Consultation & Site Walkthroughs',
          'Official Developer Receipt & Allotment Verification',
          'Zero middleman markups — direct authorized partner channel',
        ],
        links: [
          {
            label: 'Connect Overseas Desk on WhatsApp',
            href: buildWhatsAppUrl('Hello MBS Properties, I am an Overseas Pakistani client and would like a private consultation.'),
            external: true,
            variant: 'whatsapp',
          },
          { label: 'Advisory Framework', href: '/investment', variant: 'subtle' },
        ],
        options: [{ label: '← Main Menu', action: 'main_menu' }],
      });
      return;
    }

    if (action === 'menu_contact') {
      pushConversation(label, {
        text: `${legalCredentials.legalEntityName} — SECP & FBR Registered Leadership & Channels:`,
        bullets: [
          `SECP CUIN: ${legalCredentials.secpCuin} | FBR NTN & DNFBP: ${legalCredentials.fbrNtn}`,
          `Founder & CEO: ${contactDetails.founderAndCeo} (Member LCCI & Pakistan Youth Parliament)`,
          `Partner & Co-Founder: ${contactDetails.partnerName} (${contactDetails.partnerPhoneDisplay})`,
          `Company Mobile / WhatsApp: ${contactDetails.companyMobileDisplay}`,
          `Landline: ${contactDetails.landlineDisplay} | Email: ${contactDetails.email}`,
        ],
        links: [
          { label: 'Verify SECP & FBR Credentials', href: '/credentials', variant: 'gold' },
          { label: `Call ${contactDetails.companyMobileDisplay}`, href: `tel:${contactDetails.companyMobile}`, variant: 'subtle' },
          {
            label: 'WhatsApp Official Line',
            href: buildWhatsAppUrl('Hello MBS Properties, I would like to speak with an advisor.'),
            external: true,
            variant: 'whatsapp',
          },
          { label: 'Open Contact Page', href: '/contact', variant: 'subtle' },
        ],
        options: [{ label: '← Main Menu', action: 'main_menu' }],
      });
      return;
    }

    // ── Guided 3-step lead qualification flow ──
    if (action === 'start_qualify') {
      setLeadDraft({});
      pushConversation(label, {
        text: 'Step 1 of 3: Which project or portfolio are you most interested in?',
        options: [
          { label: 'Burj Quaid (ABS Developers)', action: 'q_proj:Burj Quaid' },
          { label: 'Pearl One Courtyard / Tower', action: 'q_proj:Pearl One Series' },
          { label: 'Urban City Lahore', action: 'q_proj:Urban City Lahore' },
          { label: 'Etihad Town Lahore', action: 'q_proj:Etihad Town Lahore' },
          { label: 'Commercial / General Advisory', action: 'q_proj:Commercial & General Portfolio' },
        ],
      });
      return;
    }

    if (action.startsWith('q_proj:')) {
      const project = action.replace('q_proj:', '');
      setLeadDraft((d) => ({ ...d, project }));
      pushConversation(label, {
        text: `Great choice (${project}). Step 2 of 3: What payment or investment preference suits you?`,
        options: [
          { label: 'Easy Monthly Installments', action: 'q_purpose:Installment Plan' },
          { label: 'Cash / Ready Possession', action: 'q_purpose:Cash / Ready Possession' },
          { label: 'Commercial Rental Yield', action: 'q_purpose:Commercial Investment' },
          { label: 'Overseas Remote Booking', action: 'q_purpose:Overseas Client Booking' },
        ],
      });
      return;
    }

    if (action.startsWith('q_purpose:')) {
      const purpose = action.replace('q_purpose:', '');
      setLeadDraft((d) => ({ ...d, purpose }));
      pushConversation(label, {
        text: 'Step 3 of 3: Which Lahore office (10 AM – 7 PM) or consultation mode works best for you?',
        options: [
          { label: 'DHA Raya Phase 6 Commercial', action: 'q_office:DHA Raya Phase 6 Commercial' },
          { label: 'Etihad Town Phase 2', action: 'q_office:Etihad Town Phase 2' },
          { label: '499 Bilal Block, Nishtar Colony', action: 'q_office:499 Bilal Block Nishtar Colony' },
          { label: 'Lavandus Block, Bahria Town', action: 'q_office:Lavandus Block Bahria Town' },
          { label: 'Online / Phone Consultation', action: 'q_office:Online Video / Phone Call' },
        ],
      });
      return;
    }

    if (action.startsWith('q_office:')) {
      const office = action.replace('q_office:', '');
      const project = leadDraft.project || 'MBS Portfolio';
      const purpose = leadDraft.purpose || 'Investment Inquiry';
      setLeadDraft({ project, purpose, office });

      const summaryMsg = `Hello MBS Properties, I completed the guided concierge inquiry:\n• Interest: ${project}\n• Preference: ${purpose}\n• Preferred Office/Mode: ${office}\nPlease share available allocations and next steps.`;

      pushConversation(label, {
        text: 'Your consultation brief is ready! Tap below to send directly to our senior advisor on WhatsApp or call us:',
        bullets: [
          `Project: ${project}`,
          `Preference: ${purpose}`,
          `Office / Mode: ${office}`,
        ],
        links: [
          {
            label: 'Send Brief on WhatsApp Now',
            href: buildWhatsAppUrl(summaryMsg),
            external: true,
            variant: 'whatsapp',
          },
          {
            label: `Call ${contactDetails.companyMobileDisplay}`,
            href: `tel:${contactDetails.companyMobile}`,
            variant: 'gold',
          },
        ],
        options: [
          { label: 'Start New Inquiry', action: 'start_qualify' },
          { label: '← Main Menu', action: 'main_menu' },
        ],
      });
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setInput('');

    const q = trimmed.toLowerCase();
    const activeItems = liveInventory.filter((item) => item.status !== 'Sold' && item.status !== 'Hidden');
    const inventoryMatches = matchInventoryListings(trimmed, activeItems);

    const explicitlyAsksInventory =
      /(inventory|resale|available|for sale|sell|bechna|kharid|khareed|buy|marla|kanal|sq\.?ft|square feet|lac|crore|courtyard 3|courtyard-3)/.test(
        q
      );

    if (explicitlyAsksInventory && inventoryMatches.length > 0) {
      const topMatches = inventoryMatches.slice(0, 4);
      pushConversation(trimmed, {
        text: `Found ${inventoryMatches.length} matching live propert${inventoryMatches.length === 1 ? 'y' : 'ies'} in MBS Inventory:`,
        bullets: topMatches.map(
          (it) =>
            `${it.title} — ${it.area_size} • ${it.price_display} (${it.project_or_society}) [${it.status}]`
        ),
        links: [
          ...topMatches.map((it) => ({
            label: `Open Details: ${it.title}`,
            href: `/inventory/${it.slug}`,
            newTab: true,
            variant: 'gold' as const,
          })),
          { label: 'View All Live Inventory', href: '/inventory', variant: 'subtle' },
          {
            label: 'Inquire Directly on WhatsApp',
            href: buildWhatsAppUrl(`Hello MBS Properties, I am asking about live inventory: "${trimmed}"`),
            external: true,
            variant: 'whatsapp',
          },
        ],
        options: [
          { label: 'Show All Live Inventory', action: 'menu_inventory' },
          { label: '← Main Menu', action: 'main_menu' },
        ],
      });
      return;
    }

    if (/(inventory|resale|for sale|available listing|sell my|bechna)/.test(q)) {
      handleAction('menu_inventory', trimmed);
      return;
    }

    if (inventoryMatches.length > 0 && !/(office|location|address|map|secp|ntn|fbr|overseas)/.test(q)) {
      const topMatches = inventoryMatches.slice(0, 3);
      pushConversation(trimmed, {
        text: `Here are ${inventoryMatches.length} live propert${inventoryMatches.length === 1 ? 'y' : 'ies'} matching "${trimmed}" (plus you can explore our full authorized portfolios below):`,
        bullets: topMatches.map(
          (it) =>
            `${it.title} — ${it.area_size} • ${it.price_display} (${it.project_or_society}) [${it.status}]`
        ),
        links: [
          ...topMatches.map((it) => ({
            label: `Open Details: ${it.title}`,
            href: `/inventory/${it.slug}`,
            newTab: true,
            variant: 'gold' as const,
          })),
          { label: 'Browse All Inventory', href: '/inventory', variant: 'subtle' },
          {
            label: 'Ask Advisor on WhatsApp',
            href: buildWhatsAppUrl(`Hello MBS Properties, please guide me regarding: ${trimmed}`),
            external: true,
            variant: 'whatsapp',
          },
        ],
        options: [
          { label: 'Projects & Payment Plans', action: 'menu_projects' },
          { label: '← Main Menu', action: 'main_menu' },
        ],
      });
      return;
    }

    if (/(burj|quaid|82|skyscraper|penthouse|1bhk|2bhk|3bhk|1 bhk|2 bhk|3 bhk|abs)/.test(q)) {
      handleAction('proj_abs', trimmed);
      return;
    }
    if (/(urban|city venture|oasis|city tech|city fest|vista|gt road|motorway)/.test(q)) {
      handleAction('proj_urban', trimmed);
      return;
    }
    if (/(etihad|eithad|raiwind|lda)/.test(q)) {
      handleAction('proj_etihad', trimmed);
      return;
    }
    if (/(commercial|shop|plaza|mall)/.test(q)) {
      handleAction('proj_commercial', trimmed);
      return;
    }
    if (/(office|location|address|map|nishtar|bilal|499|raya|bahria|lavandus|time|timing|hours|open)/.test(q)) {
      handleAction('menu_offices', trimmed);
      return;
    }
    if (/(overseas|uk|dubai|uae|usa|canada|saudi|abroad)/.test(q)) {
      handleAction('menu_overseas', trimmed);
      return;
    }
    if (/(phone|number|call|contact|whatsapp|email|qasim|zulnurain|ceo|secp|ntn|fbr|dnfbp|legal|register|verify|trusted)/.test(q)) {
      handleAction('menu_contact', trimmed);
      return;
    }
    if (/(book|visit|price|rate|plan|installment|invest|buy|plot|flat|apartment)/.test(q)) {
      handleAction('start_qualify', trimmed);
      return;
    }

    // Fallback: never hit a dead end — forward user's exact message cleanly to WhatsApp
    pushConversation(trimmed, {
      text: `Thank you for your question ("${trimmed}"). For accurate pricing and live inventory availability, our senior advisor can reply directly on WhatsApp or guide you below:`,
      links: [
        {
          label: 'Send Question on WhatsApp',
          href: buildWhatsAppUrl(`Hello MBS Properties, I have a question: ${trimmed}`),
          external: true,
          variant: 'whatsapp',
        },
      ],
      options: INITIAL_OPTIONS,
    });
  };

  const isHome = pathname === '/';

  return (
    <>
      {/* Floating Concierge Trigger Button — Same desktop pill icon/style, positioned at exact mobile FAB spot */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open MBS Properties Guided Concierge Chatbot"
          className={`fixed right-4 sm:right-6 ${
            isHome ? 'bottom-[13%] sm:bottom-14' : 'bottom-5 sm:bottom-6'
          } z-[99] print:hidden flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full bg-gradient-to-r from-[#0B1F33] to-[#06121E] text-white border border-[#C8A45D]/70 shadow-[0_8px_28px_rgba(0,0,0,0.45),0_0_20px_rgba(200,164,93,0.35)] hover:border-[#C8A45D] hover:scale-105 active:scale-95 transition-all duration-200 group`}
        >
          <span className="relative flex items-center justify-center w-7 h-7 rounded-full bg-[#C8A45D] text-[#06121E] shrink-0">
            <MessageCircle className="w-4 h-4 fill-current" />
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#06121E] animate-pulse" />
          </span>
          <div className="text-left leading-tight pr-0.5">
            <span className="block text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-white">
              Ask MBS
            </span>
            <span className="block text-[8px] sm:text-[9px] text-[#C8A45D] font-mono">
              Instant Concierge
            </span>
          </div>
        </button>
      )}

      {/* Open Chatbot Drawer / Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="MBS Properties Guided Concierge"
          className={`fixed z-[10000] print:hidden ${
            isHome ? 'bottom-14 left-3 right-3 sm:left-auto sm:right-6' : 'bottom-4 left-3 right-3 sm:left-auto sm:right-6 sm:bottom-6'
          } sm:w-[400px] h-[520px] max-h-[78dvh] rounded-2xl overflow-hidden bg-[#060E1A] text-white border border-[#C8A45D]/60 shadow-[0_25px_70px_rgba(0,0,0,0.85)] flex flex-col`}
        >
          {/* Header */}
          <div className="px-4 py-3.5 bg-gradient-to-r from-[#0B1F33] to-[#071522] border-b border-[#C8A45D]/30 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#C8A45D]/15 border border-[#C8A45D]/50 flex items-center justify-center text-[#C8A45D] shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white truncate">
                  MBS Concierge
                </h3>
                <p className="text-[10px] text-emerald-400 flex items-center gap-1.5 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Online • Guided Advisory</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleRestart}
                title="Restart chat"
                aria-label="Restart chat"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 flex items-center justify-center transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close chat"
                aria-label="Close chat"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-red-500/80 text-white flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Top Strip */}
          <div className="px-3 py-2 bg-[#040A12] border-b border-white/10 flex items-center justify-between text-[10px] text-white/60 shrink-0">
            <span className="flex items-center gap-1">
              <Building2 className="w-3 h-3 text-[#C8A45D]" />
              <span>ABS • Urban City • Etihad • Live Stock</span>
            </span>
            <span className="flex items-center gap-1 font-mono text-[#C8A45D]">
              <Globe className="w-3 h-3" />
              <span>
                {liveInventory.filter((i) => i.status !== 'Sold' && i.status !== 'Hidden').length} Live Units
              </span>
            </span>
          </div>

          {/* Messages Stream */}
          <div
            ref={scrollRef}
            data-lenis-prevent
            className="flex-1 overflow-y-auto overscroll-contain p-3.5 space-y-3.5 scroll-smooth"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#C8A45D] text-[#06121E] font-semibold rounded-br-sm'
                      : 'bg-[#0C1B2E] border border-white/10 text-white/90 rounded-bl-sm'
                  }`}
                >
                  <p>{msg.text}</p>

                  {msg.bullets && msg.bullets.length > 0 && (
                    <ul className="mt-2 space-y-1.5 text-[11px] text-white/80">
                      {msg.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3 h-3 text-[#C8A45D] shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {msg.links && msg.links.length > 0 && (
                    <div className="mt-2.5 flex flex-col gap-1.5">
                      {msg.links.map((lnk, i) => {
                        const cls =
                          lnk.variant === 'whatsapp'
                            ? 'bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold'
                            : lnk.variant === 'gold'
                            ? 'bg-[#C8A45D] hover:brightness-110 text-[#06121E] font-bold'
                            : 'bg-white/10 hover:bg-white/20 text-white border border-white/15';

                        if (lnk.external || lnk.newTab || lnk.href.startsWith('tel:')) {
                          const openBlank = Boolean(lnk.external || lnk.newTab);
                          return (
                            <a
                              key={i}
                              href={lnk.href}
                              target={openBlank ? '_blank' : undefined}
                              rel={openBlank ? 'noopener noreferrer' : undefined}
                              className={`px-3 py-2 rounded-lg text-[11px] flex items-center justify-between gap-2 transition-all ${cls}`}
                            >
                              <span className="truncate">{lnk.label}</span>
                              {lnk.href.startsWith('tel:') ? (
                                <Phone className="w-3 h-3 shrink-0" />
                              ) : lnk.href.includes('google.com/maps') ? (
                                <MapPin className="w-3 h-3 shrink-0" />
                              ) : (
                                <ExternalLink className="w-3 h-3 shrink-0" />
                              )}
                            </a>
                          );
                        }

                        return (
                          <Link
                            key={i}
                            href={lnk.href}
                            onClick={() => setIsOpen(false)}
                            className={`px-3 py-2 rounded-lg text-[11px] flex items-center justify-between gap-2 transition-all ${cls}`}
                          >
                            <span className="truncate">{lnk.label}</span>
                            <ArrowRight className="w-3 h-3 shrink-0" />
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Guided Interactive Chips */}
                {msg.options && msg.options.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5 max-w-[95%]">
                    {msg.options.map((opt, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleAction(opt.action, opt.label)}
                        className="px-2.5 py-1.5 rounded-lg bg-[#0A192B] hover:bg-[#C8A45D] hover:text-[#06121E] border border-[#C8A45D]/40 text-[11px] font-medium text-[#C8A45D] transition-all text-left"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={handleSend}
            className="p-2.5 bg-[#040A12] border-t border-white/10 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about live inventory, Pearl One, Etihad, plans..."
              className="flex-1 bg-[#0B1B2E] border border-white/15 focus:border-[#C8A45D] rounded-xl px-3 py-2 text-xs text-white placeholder:text-white/40 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="w-9 h-9 rounded-xl bg-[#C8A45D] hover:brightness-110 text-[#06121E] flex items-center justify-center shrink-0 transition-all active:scale-95"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
