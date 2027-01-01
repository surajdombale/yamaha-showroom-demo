import Link from 'next/link';
import { POSTS, day } from '@/data/posts';
import { asset } from '@/site.config';

export default function PostCards({ title, as: H = 'h2', intro, skip, limit = 99 }) {
  return <section className="range posts"><div><H>{title}</H>{intro && <p style={{ marginTop: 12 }}>{intro}</p>}</div>
    <div className="cards">{POSTS.filter(p => p.slug !== skip).slice(0, limit).map(p => <article className="card" key={p.slug}>
      <Link className="pic" href={`/blog/${p.slug}/`} tabIndex={-1} aria-hidden="true"><img src={asset(p.image)} alt="" loading="lazy" style={{ objectPosition: p.position }} /></Link>
      <div className="body"><div><p className="small"><time dateTime={p.date}>{day(p.date)}</time></p><h3><Link href={`/blog/${p.slug}/`}>{p.title}</Link></h3><p>{p.summary}</p></div></div></article>)}</div></section>;
}
