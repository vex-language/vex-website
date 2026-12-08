import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/metadata';

export const dynamic = 'force-static';

const crawlers = [
  'Googlebot',
  'Google-Extended',
  'Bingbot',
  'Applebot',
  'Applebot-Extended',
  'DuckDuckBot',
  'YandexBot',
  'Baiduspider',
  'GPTBot',
  'OAI-SearchBot',
  'PerplexityBot',
  'Perplexity-User',
  'CCBot',
  'Meta-ExternalAgent',
  'Amazonbot',
  'MistralAI-User',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }, ...crawlers.map((userAgent) => ({ userAgent, allow: '/' }))],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
