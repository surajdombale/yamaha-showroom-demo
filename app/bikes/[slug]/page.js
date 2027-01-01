import Link from 'next/link';
import Card from '@/components/Card';
import Colours from '@/components/Colours';
import Enquiry from '@/components/Enquiry';
import JsonLd from '@/components/JsonLd';
import Room from '@/components/Room';
import { BIKES, findBike } from '@/data/bikes';
import { POSTS } from '@/data/posts';
import { SHOWROOM, full, meta } from '@/site.config';

export const dynamicParams = false;
export const generateStaticParams = () => BIKES.map(b => ({ slug: b.slug }));
export async function generateMetadata({ params }) {
  const b = findBike((await params).slug), spec = Object.fromEntries(b.specs);
  return meta(`Yamaha ${b.name}: specs, colours and on-road quote`, `Yamaha ${b.name} at ${SHOWROOM.name}, ${SHOWROOM.town}: ${b.trio.map(x => x[1]).join(', ')}, ${spec['Gearbox']} gearbox, ${spec['Fuel tank']} tank. See colours and ask for an on-road quote.`, `/bikes/${b.slug}/`, b.card || '/img/share.jpg');
}

export default async function BikePage({ params }) {
  const b = findBike((await params).slug), next = BIKES[(BIKES.indexOf(b) + 1) % BIKES.length], reads = POSTS.filter(p => p.bikes.includes(b.slug));
  return <div className="bike">
    <div className="crumb"><Link href="/bikes/">← All bikes</Link><Link href={`/bikes/${next.slug}/`}>{next.name} →</Link></div>
    <Room slug={b.slug} />
    <section className="facts" id="details">
      <div className="col"><div><h2>About the {b.name}</h2><p style={{ marginTop: 14 }}>{b.intro}</p></div>
        <ul className="plus">{b.plus.map(x => <li key={x}>{x}</li>)}</ul>
        <div><h3>{b.colours.length > 1 ? 'Colours' : 'Colour'}</h3><p className="small" style={{ margin: '6px 0 12px' }}>Tap a colour to ask if it is in stock.</p><Colours colours={b.colours} /></div>
        <div className="row"><a className="btn fill" href="#enquiry">Get on-road price</a></div>
        {reads.length > 0 && <div><h3>Read more</h3><ul className="reads">{reads.map(p => <li key={p.slug}><Link href={`/blog/${p.slug}/`}>{p.title}</Link></li>)}</ul></div>}</div>
      <div className="col"><h2>Specifications</h2><dl className="spec">{b.specs.map(([k, x]) => <div key={k}><dt>{k}</dt><dd>{x}</dd></div>)}</dl>
        <p className="small">Figures and colours from Yamaha Motor India, January 2027. Confirm with the showroom before you buy.{b.frames ? '' : ' The photo may show an earlier model year.'}</p></div>
    </section>
    <section className="range"><h2>Other bikes</h2><div className="cards">{BIKES.filter(x => x !== b).map(x => <Card key={x.slug} bike={x} />)}</div></section>
    <Enquiry slug={b.slug} />
    <JsonLd data={{ '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Bikes', '/bikes/'], [`Yamaha ${b.name}`, `/bikes/${b.slug}/`]].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: full(p) })) }} />
  </div>;
}
