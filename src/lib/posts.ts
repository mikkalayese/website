import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export const PILLARS = {
  work: 'Work Hacking',
  skill: 'Skill Hacking',
  leverage: 'Leverage Hacking',
  life: 'Life Hacking',
} as const;
export type Pillar = keyof typeof PILLARS;

export interface Post {
  slug: string;
  title: string;
  summary: string;
  date: string; // YYYY-MM-DD or ''
  dateLabel: string;
  pillar: Pillar;
  pillarLabel: string;
  coverImage: string | null;
  draft: boolean;
  minutes: number;
}

// Drafts are visible while you work (`npm run dev`) and hidden on the live site.
const SHOW_DRAFTS = import.meta.env.DEV;

function readingMinutes(body = ''): number {
  const text = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~|-]/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function formatDate(date: string): string {
  if (!date) return '';
  return new Date(date + 'T00:00:00Z').toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  });
}

function toPost(entry: CollectionEntry<'posts'>): Post {
  const d = entry.data;
  return {
    slug: entry.id,
    title: d.title,
    summary: d.summary,
    date: d.publishedDate,
    dateLabel: formatDate(d.publishedDate),
    pillar: d.pillar,
    pillarLabel: PILLARS[d.pillar],
    coverImage: d.coverImage,
    draft: d.draft,
    minutes: readingMinutes(entry.body),
  };
}

/** All visible posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('posts', (e) => SHOW_DRAFTS || !e.data.draft);
  return all.map(toPost).sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

/** One post plus its entry (render it with `render(entry)` from astro:content). */
export async function getPost(slug: string): Promise<(Post & { entry: CollectionEntry<'posts'> }) | null> {
  const entry = await getEntry('posts', slug);
  if (!entry || (entry.data.draft && !SHOW_DRAFTS)) return null;
  return { ...toPost(entry), entry };
}
