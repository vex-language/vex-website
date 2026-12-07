import { notFound } from 'next/navigation';
import { source } from '@/lib/source';
import { fullText, textResponse } from '@/lib/llms';

export const dynamic = 'force-static';
export const dynamicParams = false;

/// `/docs/a/b` is served as `/md/docs/a/b.md`, and `/docs` as `/md/docs.md`.
const mdPath = (url: string) => `${url.slice(1)}.md`.split('/');

export function generateStaticParams() {
  return source.getPages().map((page) => ({ slug: mdPath(page.url) }));
}

export async function GET(_req: Request, { params }: RouteContext<'/md/[...slug]'>) {
  const { slug } = await params;
  const page = source.getPages().find((p) => mdPath(p.url).join('/') === slug.join('/'));
  if (!page) notFound();
  return textResponse(`${await fullText(page)}\n`);
}
