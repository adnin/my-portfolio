import type { MetadataRoute } from 'next';
import { getAllProjects } from '@/lib/mdx';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.SITE_URL || 'http://localhost:3000';
  const projects = await getAllProjects();

  return [
    { url: `${siteUrl}/`, lastModified: new Date() },
    { url: `${siteUrl}/projects`, lastModified: new Date() },
    ...projects.map((p) => ({ url: `${siteUrl}/projects/${p.slug}`, lastModified: new Date() })),
    { url: `${siteUrl}/contact`, lastModified: new Date() },
  ];
}
