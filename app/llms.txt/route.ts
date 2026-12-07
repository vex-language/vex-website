import { intro, link, sections, textResponse } from '@/lib/llms';
import { siteUrl } from '@/lib/metadata';

export const dynamic = 'force-static';

export function GET() {
  const parts = [intro];
  for (const { name, pages } of sections()) parts.push(`## ${name}\n\n${pages.map(link).join('\n')}`);
  parts.push(`## Optional\n\n- [Full documentation](${siteUrl}/llms-full.txt): every docs page as one Markdown file`);
  return textResponse(parts.join('\n\n') + '\n');
}
