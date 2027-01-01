import { BIKES } from '@/data/bikes';
import { POSTS } from '@/data/posts';
import { full } from '@/site.config';
export const dynamic = 'force-static';
export default function sitemap() {
  return [...['/', '/bikes/', '/showroom/', '/blog/', '/enquire/'].map(p => ({ url: full(p) })),
    ...BIKES.map(b => ({ url: full(`/bikes/${b.slug}/`) })), ...POSTS.map(p => ({ url: full(`/blog/${p.slug}/`), lastModified: p.date }))];
}
