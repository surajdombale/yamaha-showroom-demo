import Link from 'next/link';
import Card from '@/components/Card';
import JsonLd from '@/components/JsonLd';
import PostCards from '@/components/PostCards';
import { findBike } from '@/data/bikes';
import { POSTS, day, findPost } from '@/data/posts';
import { SHOWROOM, asset, full, meta } from '@/site.config';

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map(p => ({ slug: p.slug }));
export async function generateMetadata({ params }) { const p = findPost((await params).slug); return meta(p.title, p.summary, `/blog/${p.slug}/`, p.image, 'article'); }

export default async function Post({ params }) {
  const p = findPost((await params).slug), [a, b] = (p.compare || []).map(findBike);
  return <>
    <article className="article"><p className="small"><Link href="/blog/">Blog</Link>, <time dateTime={p.date}>{day(p.date)}</time></p>
      <h1>{p.title}</h1><p className="lead">{p.summary}</p>
      <img src={asset(p.image)} alt="" style={{ objectPosition: p.position }} />
      {a && <div className="wide"><table><thead><tr><th scope="col">Specification</th><th scope="col"><Link href={`/bikes/${a.slug}/`}>{a.name}</Link></th><th scope="col"><Link href={`/bikes/${b.slug}/`}>{b.name}</Link></th></tr></thead>
        <tbody>{a.specs.map(([k, x], i) => <tr key={k} className={x === b.specs[i][1] ? '' : 'diff'}><th scope="row">{k}</th><td>{x}</td><td>{b.specs[i][1]}</td></tr>)}</tbody></table></div>}
      {p.parts.map(([h, ...body]) => <section key={h}><h2>{h}</h2>{body.map((x, i) => Array.isArray(x) ? <ul key={i}>{x.map(t => <li key={t}>{t}</li>)}</ul> : <p key={i}>{x}</p>)}</section>)}
      <div className="row"><Link className="btn fill" href={`/enquire/?bike=${p.bikes[0]}`}>Book a test ride</Link></div></article>
    <section className="range"><h2>Bikes in this post</h2><div className="cards">{p.bikes.map(s => <Card key={s} bike={findBike(s)} />)}</div></section>
    <PostCards title="More from the blog" skip={p.slug} />
    <JsonLd data={{ '@type': 'BlogPosting', headline: p.title, description: p.summary, image: full(p.image), datePublished: p.date, mainEntityOfPage: full(`/blog/${p.slug}/`), author: { '@type': 'Organization', name: SHOWROOM.name }, publisher: { '@type': 'Organization', name: SHOWROOM.name } }} />
  </>;
}
