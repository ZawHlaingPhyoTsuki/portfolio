import type { MetadataRoute } from 'next';
import { visibleProjects } from '@/data';
import { SITE_URL } from '@/lib/seo';

const routes = ['', '/experience', '/projects', '/highlights', '/tech-stack'];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = routes.map((route) => ({ url: `${SITE_URL}${route}` }));
  const projectRoutes = visibleProjects.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
  }));
  const codeRoutes = visibleProjects
    .filter((project) => project.codeViewer && project.repo)
    .map((project) => ({
      url: `${SITE_URL}/projects/${project.slug}/code`,
    }));

  return [...staticRoutes, ...projectRoutes, ...codeRoutes];
}
