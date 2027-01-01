import { Fragment } from 'react';
import Link from 'next/link';
import { SHOWROOM as S, asset, meta } from '@/site.config';

export const metadata = meta(`Showroom in ${S.town}, Daund: hours and directions`, `Visit ${S.name} at ${S.address}. Opening hours, test rides, service, exchange, finance and directions on the Pune–Solapur road.`, '/showroom/');
export default function Showroom() {
  return <section className="hub" id="showroom">
    <div className="text"><div><h1>On the Pune–Solapur road</h1><p style={{ marginTop: 14 }}>{S.town} is on the highway in Daund taluka, easy to reach from Daund, Yavat and the villages around. Test a bike here, and bring it back here for service.</p></div>
      <ul className="serv">{S.services.map(([t, d]) => <li key={t}><b>{t}</b>{d}</li>)}</ul>
      <div className="map"><h2 className="h3">Finding us</h2><ol className="route">{S.route.map(([a, b, here]) => <li key={a} className={here || ''}><b>{a}</b>{b}</li>)}</ol>
        <p className="small">Route sketch, not to scale.</p>{S.mapUrl && <p style={{ marginTop: 12 }}><a className="btn" href={S.mapUrl}>Open {S.town} in Google Maps</a></p>}</div>
      <div className="row"><Link className="btn fill" href="/enquire/">Book a test ride</Link></div></div>
    <div className="side" data-scene=""><div className="photo"><img src={asset('/img/fz-front.webp')} alt="Black Yamaha FZ-S parked on a paved forecourt" /></div>
      <div className="glass hours"><h2 className="h3">Opening hours</h2><dl>{S.hours.map(([a, b]) => <Fragment key={a}><dt>{a}</dt><dd>{b}</dd></Fragment>)}</dl>
        <p>{S.address}<br />Phone {S.phone}</p><p className="small" style={{ marginTop: 8 }}>Sample hours and phone number.</p></div></div>
  </section>;
}
