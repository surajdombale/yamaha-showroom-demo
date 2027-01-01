import { Public_Sans, Saira } from 'next/font/google';
import './globals.css';
import Link from 'next/link';
import Chrome from '@/components/Chrome';
import JsonLd from '@/components/JsonLd';
import { BIKES } from '@/data/bikes';
import { LIVE, SHOWROOM, SITE_URL, full, meta } from '@/site.config';

const head = Saira({ subsets: ['latin'], variable: '--font-head', display: 'swap' });
const body = Public_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' });

export const viewport = { themeColor: '#17191c' };
export const metadata = {
  ...meta(`${SHOWROOM.name}, ${SHOWROOM.town}`, `Yamaha motorcycles in ${SHOWROOM.town}, Daund, Pune district.`, '/'),
  metadataBase: new URL(SITE_URL),
  title: { default: `${SHOWROOM.name}, ${SHOWROOM.town}`, template: `%s | ${SHOWROOM.name} ${SHOWROOM.town}` },
  robots: LIVE ? { index: true, follow: true } : { index: false, follow: false }
};

export default function Layout({ children }) {
  const S = SHOWROOM;
  return <html lang="en-IN" data-scroll-behavior="smooth" className={`${head.variable} ${body.variable}`}><body>
    {!LIVE && <div className="strip">Concept demo, not an official Yamaha site. Showroom details are samples.</div>}
    <Chrome />
    <main>{children}</main>
    <footer><div><h2>{S.name}, {S.town}</h2><p>{S.address}<br />Phone {S.phone}</p></div>
      <div><ul className="links">{BIKES.map(b => <li key={b.slug}><Link href={`/bikes/${b.slug}/`}>Yamaha {b.name}</Link></li>)}<li><Link href="/showroom/">Showroom</Link></li><li><Link href="/blog/">Blog</Link></li><li><Link href="/enquire/">Enquire</Link></li></ul>
        {!LIVE && <p>This is a design concept. The showroom name, hours and phone number are samples. Yamaha, FZ, FZ-X, MT-15 and R15 are trademarks of Yamaha Motor Co., Ltd., which has not endorsed it.</p>}
        <p>Some photos show earlier model years. Models and colours can change.</p></div></footer>
    {LIVE && <JsonLd data={{ '@type': 'MotorcycleDealer', name: S.name, url: full('/'), image: full('/img/share.jpg'), telephone: S.phone, address: { '@type': 'PostalAddress', streetAddress: S.address, addressLocality: S.town, addressRegion: 'Maharashtra', postalCode: '412219', addressCountry: 'IN' } }} />}
  </body></html>;
}
