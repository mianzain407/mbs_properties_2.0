import { MetadataRoute } from 'next';
import { unstable_noStore as noStore } from 'next/cache';
import { projects } from '@/data/projects';
import { insights } from '@/data/insights';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  noStore();
  const baseUrl = 'https://www.mbsproperties.co';

  const staticRoutes: { path: string; priority: number }[] = [
    { path: '', priority: 1.0 },
    { path: '/etihad-town', priority: 0.95 },
    { path: '/urban-city-lahore', priority: 0.95 },
    { path: '/abs-developers', priority: 0.95 },
    { path: '/commercial', priority: 0.95 },
    { path: '/projects', priority: 0.9 },
    { path: '/inventory', priority: 0.9 },
    { path: '/credentials', priority: 0.9 },
    { path: '/about', priority: 0.85 },
    { path: '/investment', priority: 0.85 },
    { path: '/insights', priority: 0.85 },
    { path: '/contact', priority: 0.9 },
    { path: '/privacy-policy', priority: 0.5 },
    { path: '/terms', priority: 0.5 },
  ];

  const mappedStatic = staticRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route.priority,
  }));

  const projectRoutes = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  const insightRoutes = insights.map((insight) => ({
    url: `${baseUrl}/insights/${insight.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  let inventoryRoutes: MetadataRoute.Sitemap = [];
  if (isSupabaseConfigured()) {
    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase
        .from('inventory_listings')
        .select('slug, updated_at')
        .neq('status', 'Hidden')
        .order('updated_at', { ascending: false });

      if (!error && data) {
        inventoryRoutes = data.map((item) => ({
          url: `${baseUrl}/inventory/${item.slug}`,
          lastModified: item.updated_at ? new Date(item.updated_at) : new Date(),
          changeFrequency: 'daily' as const,
          priority: 0.85,
        }));
      }
    } catch {
      inventoryRoutes = [];
    }
  }

  return [...mappedStatic, ...projectRoutes, ...insightRoutes, ...inventoryRoutes];
}
