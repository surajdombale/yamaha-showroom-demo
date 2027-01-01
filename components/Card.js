import Link from 'next/link';
import { cutout } from '@/data/bikes';
import { asset } from '@/site.config';

export const Spin = () => <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M17 10a7 7 0 1 1-2.3-5.2M17 2v4h-4" /></svg>;

export default function Card({ bike: b }) {
  const to = `/bikes/${b.slug}/`;
  return <article className="card">
    <Link className="pic" href={to} tabIndex={-1} aria-hidden="true" style={{ background: b.backdrop }}><img className={cutout(b) ? 'cutout' : ''} src={asset(b.card || cutout(b))} alt="" loading="lazy" /><span className="tag">{b.type}</span></Link>
    <div className="body"><div><h3>{b.name}</h3><p>{b.line}</p></div>
      <dl className="trio">{b.trio.map(([k, x]) => <div key={k}><dt>{k}</dt><dd>{x}</dd></div>)}</dl>
      <div className="acts">{b.frames && <Link className="btn spin" href={to} aria-label={`View the ${b.name} in 360°`}><Spin />View in 360°</Link>}<Link className="btn" href={b.frames ? `${to}#details` : to} aria-label={`Explore the ${b.name}`}>Explore bike</Link></div></div>
  </article>;
}
