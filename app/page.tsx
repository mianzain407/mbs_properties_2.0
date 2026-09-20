import React from 'react';
import { HomeHero } from '@/components/hero/HomeHero';
import { TrustPillars } from '@/components/sections/TrustPillars';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import { AbsSpotlight } from '@/components/sections/AbsSpotlight';
import { AdvisoryModel } from '@/components/sections/AdvisoryModel';
import { OverseasConcierge } from '@/components/sections/OverseasConcierge';
import { InsightsPreview } from '@/components/sections/InsightsPreview';
import { ConsultationCta } from '@/components/sections/ConsultationCta';

export default function HomePage() {
  return (
    <>
      {/* 01 — Architectural Hero */}
      <HomeHero />

      {/* 02 — Trust First. Investment Second. Growth Third. */}
      <TrustPillars />

      {/* 03 — Curated Opportunities & Benchmark Portfolio */}
      <FeaturedProjects />

      {/* 04 — ABS Developers Partnership & Pearl One Spotlight */}
      <AbsSpotlight />

      {/* 05 — Institutional Due Diligence Lifecycle */}
      <AdvisoryModel />

      {/* 06 — Specialized Non-Resident Desk (Overseas Pakistani Concierge) */}
      <OverseasConcierge />

      {/* 07 — Advisory Intelligence & Research */}
      <InsightsPreview />

      {/* 08 — Private Advisory Consultation Mandate */}
      <ConsultationCta />
    </>
  );
}
