'use client';
import Link from 'next/link';
import { useState } from 'react';
import Turntable from './Turntable';
import { BIKES, findBike } from '@/data/bikes';
import { asset } from '@/site.config';

/* floor lines: rays from the horizon and rows that widen towards the viewer */
const FLOOR = Array.from({ length: 23 }, (_, i) => `M${500 + (i - 11) * 34} 0L${500 + (i - 11) * 150} 100`).join('') + [0, 9, 24, 47, 80].map(y => `M0 ${y}H1000`).join('');

/* The dark 360 room. With a slug it shows that bike; without one it gets a bike picker. */
export default function Room({ slug }) {
  const [pick, setPick] = useState(slug || BIKES[0].slug), bike = findBike(pick), Title = slug ? 'h1' : 'h2';
  const corner = note => <div className="over t"><div className={bike.frames ? 'name' : 'name dark'}><Title>{slug && 'Yamaha '}<span style={{ whiteSpace: 'nowrap' }}>{bike.name}</span></Title><p>{[bike.colour, note].filter(Boolean).join('. ')}</p></div>
    {slug ? <a className="btn light" href="#enquiry">Enquire</a> : <Link className="btn light" href={`/bikes/${pick}/`}>Explore bike</Link>}</div>;
  return <section className="room" id="view360" data-scene="">
    {bike.frames ? <><div className="word" aria-hidden="true">360°<br />Experience</div><svg className="floor" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path d={FLOOR} /></svg><Turntable key={pick} bike={bike} corner={corner} /></>
      : <><img className="still" src={asset(bike.photo)} alt={`Yamaha ${bike.name} outdoors`} style={{ objectPosition: bike.position, transform: bike.zoom ? `scale(${bike.zoom})` : 'none' }} />{corner('360° photos coming soon')}</>}
    <div className="over b">{slug ? <a className="btn light" href="#details">Specs and colours ↓</a>
      : <div className="picker dark" role="group" aria-label="Choose a bike">{BIKES.map(b => <button key={b.slug} type="button" aria-pressed={b.slug === pick} onClick={() => setPick(b.slug)}>{b.name}</button>)}</div>}</div>
  </section>;
}
