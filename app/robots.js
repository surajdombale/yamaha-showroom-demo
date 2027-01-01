import { full } from '@/site.config';
export const dynamic = 'force-static';
// Pages stay crawlable even as a demo: Google has to read a page to see its noindex tag.
export default function robots() { return { rules: { userAgent: '*', allow: '/' }, sitemap: full('/sitemap.xml') }; }
