import { intro, link, sections, textResponse } from '@/lib/llms';
import { posts } from '@/lib/blog';
import { siteUrl } from '@/lib/metadata';

export const dynamic = 'force-static';

export function GET() {
  const parts = [intro];
  for (const { name, pages } of sections()) parts.push(`## ${name}\n\n${pages.map(link).join('\n')}`);
  const blog = posts().map((p) => `- [${p.data.title}](${siteUrl}${p.url}): ${p.data.description}`);
  parts.push(`## Blog\n\n${[`- [All posts](${siteUrl}/blog), also as an RSS feed at ${siteUrl}/blog/rss.xml`, ...blog].join('\n')}`);
  parts.push(`## Optional\n\n- [Full documentation](${siteUrl}/llms-full.txt): every docs page as one Markdown file`);
  return textResponse(parts.join('\n\n') + '\n');
}
