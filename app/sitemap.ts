import { readdir } from 'node:fs/promises';
import path from 'node:path';
import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogDirectory = path.join(process.cwd(), 'app', 'b');
  const entries = await readdir(blogDirectory, { recursive: true, withFileTypes: true });
  const blogRoutes = entries
    .filter((entry) => entry.isFile() && entry.name === 'page.mdx')
    .map((entry) => path.relative(blogDirectory, entry.parentPath))
    .filter(Boolean)
    .map((slug) => '/b/' + slug.split(path.sep).map(encodeURIComponent).join('/'))
    .sort();

  return ['/', '/work', '/contact', '/projects', ...blogRoutes].map((route) => ({
    url: new URL(route, siteUrl).href
  }));
}
