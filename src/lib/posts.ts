import { getCollection, type CollectionEntry } from 'astro:content';
import { CATEGORIES, SITE, type Category } from '../config';

export type Post = CollectionEntry<'blog'>;

/** Alle veröffentlichten Beiträge, neueste zuerst. Entwürfe sind nur im Dev-Server sichtbar. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function getCategory(slug: string): Category {
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) throw new Error(`Unbekannte Kategorie: ${slug}`);
  return cat;
}

export function postUrl(post: Post): string {
  return `/blog/${post.id}/`;
}

export function tagSlug(tag: string): string {
  return tag
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Lesezeit in Minuten (ca. 200 Wörter pro Minute, Code zählt weniger) */
export function readingTime(body: string | undefined): number {
  if (!body) return 1;
  const withoutCode = body.replace(/```[\s\S]*?```/g, (m) => ' '.repeat(Math.ceil(m.length / 3)));
  const words = withoutCode.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

const dateFmt = new Intl.DateTimeFormat(SITE.locale, { day: 'numeric', month: 'long', year: 'numeric' });
const shortFmt = new Intl.DateTimeFormat(SITE.locale, { day: '2-digit', month: '2-digit', year: 'numeric' });

export function formatDate(date: Date, style: 'long' | 'short' = 'long'): string {
  return (style === 'long' ? dateFmt : shortFmt).format(date);
}

export function collectTags(posts: Post[]): Map<string, { label: string; count: number }> {
  const map = new Map<string, { label: string; count: number }>();
  for (const p of posts) {
    for (const t of p.data.tags) {
      const slug = tagSlug(t);
      const entry = map.get(slug);
      if (entry) entry.count++;
      else map.set(slug, { label: t, count: 1 });
    }
  }
  return map;
}
