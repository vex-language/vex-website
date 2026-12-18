import type { MetadataRoute } from 'next';
import { source } from '@/lib/source';
import { siteUrl } from '@/lib/metadata';

export const dynamic = 'force-static';

const pages = ['/', '/playground', '/benchmarks', '/roadmap', '/brand', '/team', '/team/irshad', '/privacy'];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...pages, ...source.getPages().map((p) => p.url)];
  return [...new Set(paths)].map((path) => ({ url: path === '/' ? siteUrl : `${siteUrl}${path}` }));
}
