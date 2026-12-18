import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/hero/PageHeader';
import { InventoryAdminConsole } from '@/components/inventory/InventoryAdminConsole';

export const metadata: Metadata = {
  title: 'Inventory Admin Console | MBS Properties',
  robots: {
    index: false,
    follow: false,
  },
};

export default function InventoryAdminPage() {
  return (
    <>
      <PageHeader
        category="Internal Management"
        title="Inventory Admin & CRUD Desk"
        description="Private management portal for adding, updating, uploading photos, marking properties Sold, or removing listings from MBS Properties live inventory."
        breadcrumbs={[
          { label: 'Inventory', href: '/inventory' },
          { label: 'Admin' },
        ]}
      />

      <section className="py-12 sm:py-16 bg-ivory dark:bg-[#071522] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InventoryAdminConsole />
        </div>
      </section>
    </>
  );
}
