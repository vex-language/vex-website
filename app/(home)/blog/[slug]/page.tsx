import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { Footer } from '@/components/home/footer';
import { getMDXComponents } from '@/components/mdx';
import { postDate, postTime } from '@/lib/blog';
import { pageMetadata } from '@/lib/metadata';
import { blog } from '@/lib/source';

export default async function PostPage(props: PageProps<'/blog/[slug]'>) {
  const { slug } = await props.params;
  const post = blog.getPage([slug]);
  if (!post) notFound();
  const MDX = post.data.body;

  return (
    <>
      <main>
        <header className="border-b border-fd-border">
          <div className="mx-auto max-w-3xl px-4 pt-14 pb-12 md:px-6">
            <Link href="/blog" className="inline-flex items-center gap-1 text-sm text-fd-muted-foreground hover:text-fd-foreground">
              <ArrowLeft className="size-4" /> Blog
            </Link>
            <p className="mt-10 mb-3 text-[13px] font-semibold tracking-[0.12em] text-ocean uppercase dark:text-blue-400">
              <time dateTime={post.data.date}>{postDate(post)}</time>
            </p>
            <h1 className="font-display text-4xl font-light tracking-tight text-fd-foreground md:text-5xl">{post.data.title}</h1>
            <p className="mt-5 text-[17px] leading-relaxed text-fd-muted-foreground">{post.data.description}</p>
            <p className="mt-6 text-sm font-semibold text-fd-foreground">{post.data.author}</p>
          </div>
        </header>
        <article className="prose mx-auto max-w-3xl px-4 py-14 md:px-6">
          <MDX components={getMDXComponents({ a: createRelativeLink(blog, post) })} />
        </article>
      </main>
      <Footer />
    </>
  );
}

export function generateStaticParams() {
  return blog.getPages().map((post) => ({ slug: post.slugs[0] }));
}

export async function generateMetadata(props: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const { slug } = await props.params;
  const post = blog.getPage([slug]);
  if (!post) notFound();
  return pageMetadata({
    title: post.data.title,
    description: post.data.description,
    path: post.url,
    article: { publishedTime: postTime(post).toISOString(), authors: [post.data.author] },
  });
}
