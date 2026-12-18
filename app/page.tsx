import React from 'react';
import { TrumpMosaicHero } from '@/components/hero/TrumpMosaicHero';
import { HomeBottomBar } from '@/components/footer/HomeBottomBar';

export default function HomePage() {
  return (
    <div className="w-full h-[calc(100dvh-68px)] sm:h-[calc(100dvh-76px)] flex flex-col overflow-hidden select-none">
      <div className="flex-1 w-full overflow-hidden">
        <TrumpMosaicHero />
      </div>
      <HomeBottomBar />
    </div>
  );
}
