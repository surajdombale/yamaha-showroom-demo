import Link from 'next/link';
export const metadata = { title: 'Page not found' };
export default function NotFound() {
  return <section className="article"><h1>This page is not here</h1><p>The link may be old or mistyped.</p><div className="row"><Link className="btn fill" href="/bikes/">See all bikes</Link><Link className="btn" href="/">Go home</Link></div></section>;
}
