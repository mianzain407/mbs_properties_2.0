import React from 'react';
import { ProjectSpecifications } from '@/types';
import { ShieldCheck, Building, Car, Compass, Zap, ShieldAlert, Layers } from 'lucide-react';

export function ProjectSpecs({ specs }: { specs: ProjectSpecifications }) {
  const specItems = [
    { label: 'Vertical Scale', value: specs.totalFloors, icon: Building },
    { label: 'Master Built Footprint', value: specs.coveredArea, icon: Layers },
    { label: 'Automated Parking', value: specs.parkingCapacity, icon: Car },
    { label: 'Municipal Zoning', value: specs.zoning, icon: Compass },
    { label: 'Elevator Infrastructure', value: specs.elevators, icon: Building },
    { label: 'Power Redundancy', value: specs.powerBackup, icon: Zap },
    { label: 'Security & Surveillance', value: specs.security, icon: ShieldAlert },
    { label: 'Title & Land Status', value: '100% Non-Encumbered / Clear Title', icon: ShieldCheck },
  ].filter((item) => Boolean(item.value));

  return (
    <div className="bg-white dark:bg-navy-900 border border-black/8 dark:border-white/10 rounded-sm p-6 sm:p-8 shadow-sm">
      <div className="border-b border-black/5 dark:border-white/5 pb-4 mb-6">
        <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-gold">
          Technical Verification
        </span>
        <h3 className="text-xl font-bold tracking-tight text-navy dark:text-ivory mt-0.5">
          Architectural & Engineering Specifications
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-8">
        {specItems.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="flex items-start gap-3.5 pb-4 border-b border-black/5 dark:border-white/5">
              <div className="w-8 h-8 rounded bg-neutral-100 dark:bg-navy-950 flex items-center justify-center text-gold shrink-0 mt-0.5">
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-neutral-400 dark:text-neutral-500 block">
                  {item.label}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-navy dark:text-ivory mt-0.5 block leading-snug">
                  {item.value}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
