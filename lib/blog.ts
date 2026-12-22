import type { InferPageType } from 'fumadocs-core/source';
import { blog } from '@/lib/source';

export type Post = InferPageType<typeof blog>;

export const blogTitle = 'Blog';
export const blogDescription = 'News and release announcements from the Vex project.';

/// Returns every post, newest first.
export function posts(): Post[] {
  return blog.getPages().sort((a, b) => b.data.date.localeCompare(a.data.date) || a.data.title.localeCompare(b.data.title));
}

/// Returns the publication time of [post], midnight UTC on its date.
export function postTime(post: Post) {
  return new Date(`${post.data.date}T00:00:00Z`);
}

/// Formats the date of [post] as, for example, "December 22, 2026".
export function postDate(post: Post) {
  return postTime(post).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
