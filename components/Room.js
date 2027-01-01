'use client';
import Link from 'next/link';
import { useState } from 'react';
import Dot from './Dot';
import Turntable from './Turntable';
import { BIKES, cutout, findBike, photoOf } from '@/data/bikes';
import { asset } from '@/site.config';

/* floor lines: rays from the horizon and rows that widen towards the viewer */
const FLOOR = Array.from({ length: 23 }, (_, i) => `M${500 + (i - 11) * 34} 0L${500 + (i - 11) * 150} 100`).join('') + [0, 9, 24, 47, 80].map(y => `M0 ${y}H1000`).join('');
const first = b => b.frames ? '360' : b.colour || '';

/* The dark 360 room. With a slug it shows that bike; without one it gets a bike picker.
   view is '360' or the name of a colour. */
export default function Room({ slug }) {
  const [pick, setPick] = useState(slug || BIKES[0].slug), bike = findBike(pick), Title = slug ? 'h1' : 'h2';
  const [view, setView] = useState(first(bike)), turning = view === '360';
  const choose = s => { setPick(s); setView(first(findBike(s))); };
  /* on a bike's own page the enquiry form follows */
  const paint = c => { setView(c); if (slug) dispatchEvent(new CustomEvent('ask-colour', { detail: c })); };
  const corner = note => <div className="over t"><div className={bike.photo ? 'name dark' : 'name'}><Title>{slug && 'Yamaha '}<span style={{ whiteSpace: 'nowrap' }}>{bike.name}</span></Title><p aria-live="polite">{[turning && bike.colour, note].filter(Boolean).join('. ')}</p></div>
    {slug ? <a className="btn light" href="#enquiry">Enquire</a> : <Link className="btn light" href={`/bikes/${pick}/`}>Explore bike</Link>}</div>;
  const note = !view ? 'Pick a colour' : photoOf(bike, view) ? '' : 'Photo of this colour coming soon';
  const floor = <svg className="floor" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path d={FLOOR} /></svg>;
  return <section className="room" id="view360" data-scene="">
    {turning ? <><div className="word" aria-hidden="true">360°<br />Experience</div>{floor}<Turntable key={pick} bike={bike} corner={corner} /></>
      : cutout(bike) ? <>{floor}{bike.backdrop && <i className="disc" style={{ background: bike.backdrop }} />}<img className="stand" src={asset(cutout(bike, view))} alt={`Yamaha ${bike.name}${photoOf(bike, view) ? ` in ${view}` : ''}`} />{corner(note)}</>
      : <><img className="still" src={asset(bike.photo)} alt={`Yamaha ${bike.name} outdoors`} style={{ objectPosition: bike.position, transform: bike.zoom ? `scale(${bike.zoom})` : 'none' }} />{corner(note)}</>}
    {!turning && view && <div className="shade" key={view} aria-live="polite"><Dot colour={view} />{view}</div>}
    <div className="over b">
      <div className="paint dark" role="group" aria-label="360° view and colours">
        <button className="turn" type="button" aria-pressed={turning} disabled={!bike.frames} title={bike.frames ? 'Turn the bike' : '360° photos coming soon'} onClick={() => setView('360')}>360°</button>
        {bike.colours.map(c => <button key={c} type="button" title={c} aria-label={c} aria-pressed={c === view} onClick={() => paint(c)}><Dot colour={c} /></button>)}</div>
      {slug ? <a className="btn light" href="#details">Specifications ↓</a>
        : <div className="picker dark" role="group" aria-label="Choose a bike">{BIKES.map(b => <button key={b.slug} type="button" aria-pressed={b.slug === pick} onClick={() => choose(b.slug)}>{b.name}</button>)}</div>}</div>
  </section>;
}
