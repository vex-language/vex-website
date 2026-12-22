import { blogDescription, postTime, posts } from '@/lib/blog';
import { siteUrl } from '@/lib/metadata';
import { appName } from '@/lib/shared';

export const dynamic = 'force-static';

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

/// Serves the blog as an RSS 2.0 feed with absolute links.
export function GET() {
  const all = posts();
  const items = all.map((post) => {
    const url = `${siteUrl}${post.url}`;
    return `    <item>
      <title>${escape(post.data.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${postTime(post).toUTCString()}</pubDate>
      <dc:creator>${escape(post.data.author)}</dc:creator>
      <description>${escape(post.data.description)}</description>
    </item>`;
  });
  const updated = all.length ? `\n    <lastBuildDate>${postTime(all[0]).toUTCString()}</lastBuildDate>` : '';
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${appName} blog</title>
    <link>${siteUrl}/blog</link>
    <description>${escape(blogDescription)}</description>
    <language>en-us</language>${updated}
    <atom:link href="${siteUrl}/blog/rss.xml" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
