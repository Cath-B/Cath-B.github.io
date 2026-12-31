import { getCollection, type CollectionEntry } from 'astro:content';
import { SHOP_OPEN } from '../config';
import type { Lang } from '../i18n';
import { sortByEnd, stockholmNow } from './event-time';

export type Piece = CollectionEntry<'shop'>;

const statusRank = { available: 0, reserved: 1, sold: 2 } as const;

/** Pieces shown in the shop: those with at least one photo. Available first, then reserved, then sold. */
export async function getShopPieces() {
  const all = await getCollection('shop');
  return all
    .filter((p) => p.data.images.length > 0)
    .sort(
      (a, b) =>
        statusRank[a.data.status] - statusRank[b.data.status] || a.data.order - b.data.order,
    );
}

/** The shop's front page (no slug) and a page for each piece, or nothing while the shop is hidden. */
export async function getShopPages(): Promise<{ params: { slug: string | undefined }; props: { piece?: Piece } }[]> {
  if (!SHOP_OPEN) return [];
  const pieces = await getShopPieces();
  return [{ params: { slug: undefined }, props: {} }, ...pieces.map((piece) => ({ params: { slug: piece.id }, props: { piece } }))];
}

/** Events with their start and end in Stockholm time: coming ones soonest first, past ones latest first. */
export async function getEvents() {
  const all = (await getCollection('events')).map((event) => {
    const day = event.data.date.toISOString().slice(0, 10);
    return { ...event, start: `${day}T${event.data.starts}`, end: `${day}T${event.data.ends}` };
  });
  return sortByEnd(all, (event) => event.end, stockholmNow());
}

export async function getWorkshops(audience: 'teams' | 'friends') {
  const all = await getCollection('workshops');
  return all.filter((w) => w.data.audience === audience).sort((a, b) => a.data.order - b.data.order);
}

export type Post = {
  slug: string;
  entry: CollectionEntry<'blog'>;
  /** The language the post is actually written in. */
  lang: Lang;
  isFallback: boolean;
  /** Whether the post exists in both languages. */
  translated: boolean;
};

/** Every post, in the requested language when it exists, otherwise in the other one. */
export async function getPosts(lang: Lang): Promise<Post[]> {
  const all = await getCollection('blog');
  const bySlug = new Map<string, Partial<Record<Lang, CollectionEntry<'blog'>>>>();
  for (const entry of all) {
    const [slug, l] = entry.id.split('/') as [string, Lang];
    bySlug.set(slug, { ...bySlug.get(slug), [l]: entry });
  }
  const posts: Post[] = [];
  for (const [slug, versions] of bySlug) {
    const own = versions[lang];
    const other = versions[lang === 'sv' ? 'en' : 'sv'];
    const entry = own ?? other!;
    posts.push({ slug, entry, lang: own ? lang : lang === 'sv' ? 'en' : 'sv', isFallback: !own, translated: Boolean(own && other) });
  }
  return posts.sort((a, b) => a.entry.data.order - b.entry.data.order);
}
