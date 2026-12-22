import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/home/footer';
import { PageHeader } from '@/components/pages/page-header';
import { blogDescription, blogTitle, postDate, posts } from '@/lib/blog';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = {
  ...pageMetadata({ title: blogTitle, description: blogDescription, path: '/blog' }),
  alternates: { canonical: '/blog', types: { 'application/rss+xml': [{ url: '/blog/rss.xml', title: 'Vex blog' }] } },
};

export default function BlogPage() {
  return (
    <>
      <main>
        <PageHeader eyebrow="Project" title="Blog">
          {blogDescription} Follow along with the <a href="/blog/rss.xml" className="text-ocean hover:underline dark:text-blue-400">RSS feed</a>.
        </PageHeader>
        <div className="mx-auto max-w-3xl px-4 py-14 md:px-6">
          <ul className="grid gap-6">
            {posts().map((post) => (
              <li key={post.url}>
                <article className="rounded-xl border border-fd-border p-6 transition-colors hover:bg-fd-muted/50">
                  <p className="text-sm text-fd-muted-foreground">
                    <time dateTime={post.data.date}>{postDate(post)}</time> · {post.data.author}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-light tracking-tight text-fd-foreground">
                    <Link href={post.url} className="hover:text-ocean dark:hover:text-blue-400">
                      {post.data.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-fd-muted-foreground">{post.data.description}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
