import type { MetadataRoute } from 'next';
import { highlights, projects } from '@/data';
import { SITE_URL } from '@/lib/seo';

const routes = ['', '/experience', '/projects', '/highlights', '/tech-stack'];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = routes.map((route) => ({ url: `${SITE_URL}${route}` }));
  const highlightRoutes = highlights
    .filter((item) => item.slug)
    .map((item) => ({
      url: `${SITE_URL}/highlights/${item.slug}`,
    }));
  const projectRoutes = projects.map((item) => ({
    url: `${SITE_URL}/projects/${item.slug}`,
  }));

  return [...staticRoutes, ...highlightRoutes, ...projectRoutes];
}
