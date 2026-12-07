import { source } from '@/lib/source';
import { fullText, intro, textResponse } from '@/lib/llms';

export const dynamic = 'force-static';

export async function GET() {
  const bodies = await Promise.all(source.getPages().map(fullText));
  return textResponse([intro, ...bodies].join('\n\n---\n\n') + '\n');
}
