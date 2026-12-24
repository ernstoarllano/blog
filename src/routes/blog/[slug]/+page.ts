import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import type { Component } from 'svelte';

interface PostMetadata {
 title: string;
 date: string;
 category: string;
 description: string;
}
interface PostModule { default: Component; metadata: PostMetadata }
const posts = import.meta.glob<PostModule>('../*.svx');
const sources = import.meta.glob<string>('../*.svx', { query: '?raw', import: 'default' });
const metadata = import.meta.glob<PostMetadata>('../*.svx', { eager: true, import: 'metadata' });

export const load: PageLoad = async ({ params }) => {
 const path = `../${params.slug}.svx`;
 if (!(path in posts)) error(404, `Post not found: ${params.slug}`);
 const [post, source] = await Promise.all([posts[path](), sources[path]()]);
 const prose = source.replace(/^---[\s\S]*?---/, '').replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
 const seen = new Map<string, number>();
 const headings = [...prose.matchAll(/^##\s+(.+)$/gm)].map((match) => {
  const title = match[1].trim();
  const slug = title.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');
  const count = seen.get(slug) ?? 0;
  seen.set(slug, count + 1);
  return { title, id: count ? `${slug}-${count}` : slug };
 });
 const related = Object.entries(metadata)
  .filter(([other]) => other !== path)
  .map(([other, entry]) => ({ ...entry, slug: other.replace('../', '').replace('.svx', '') }))
  .sort((a, b) => Number(b.category === post.metadata.category) - Number(a.category === post.metadata.category) || b.date.localeCompare(a.date))
  .slice(0, 2);
 return {
  content: post.default,
  metadata: { ...post.metadata, datetime: post.metadata.date },
  readingMinutes: Math.max(1, Math.ceil(prose.trim().split(/\s+/).length / 220)),
  headings,
  related
 };
};
