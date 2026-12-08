import type { InferPageType } from 'fumadocs-core/source';
import { flattenTree } from 'fumadocs-core/page-tree';
import { source } from '@/lib/source';
import { siteDescription, siteUrl } from '@/lib/metadata';

type Page = InferPageType<typeof source>;

export const intro = `# Vex

> ${siteDescription}

Source code: https://github.com/vex-language/vex-lang. Try it online: ${siteUrl}/playground. Native iOS and Android apps: Vex UI, the UI framework for Vex, at https://ui.vexlang.org (llms.txt at https://ui.vexlang.org/llms.txt).

Every page below is also available as Markdown: add \`.md\` to its URL.`;

export function link(page: Page) {
  const desc = page.data.description ? `: ${page.data.description}` : '';
  return `- [${page.data.title}](${siteUrl}${page.url})${desc}`;
}

export async function fullText(page: Page) {
  const body = await page.data.getText('processed');
  return `# ${page.data.title} (${siteUrl}${page.url})\n\n${body.replace(/ \[#[\w-]+\]$/gm, '').trim()}`;
}

/// Docs pages grouped by sidebar separator and top-level folder, in sidebar order.
export function sections() {
  const byUrl = new Map(source.getPages().map((p) => [p.url, p]));
  const groups: { name: string; pages: Page[] }[] = [];
  let heading = 'Docs';
  for (const node of source.getPageTree().children) {
    if (node.type === 'separator') {
      if (typeof node.name === 'string') heading = node.name;
      continue;
    }
    const pages = flattenTree([node]).flatMap((item) => byUrl.get(item.url) ?? []);
    if (!pages.length) continue;
    const name = node.type === 'folder' && typeof node.name === 'string' ? node.name : heading;
    const group = groups.find((g) => g.name === name);
    if (group) group.pages.push(...pages);
    else groups.push({ name, pages });
  }
  return groups;
}

export function textResponse(body: string) {
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
