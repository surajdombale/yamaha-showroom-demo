'use client';
import { useEffect, useState } from 'react';
import Dot from './Dot';
import { cutout, photoOf } from '@/data/bikes';
import { asset } from '@/site.config';

/* DLX and edition names in the colour list become their own groups */
const kind = c => /\bDLX$/.test(c) ? 'DLX variant' : /\bEdition$/.test(c) ? 'Special edition' : 'Standard';

/* Photo on the left, colours and variants on the right. Picking one changes the photo,
   if the bike has a photo of that colour (looks in data/bikes.js). */
export default function Colours({ bike: b }) {
  const [pick, setPick] = useState(b.colour || '');
  const pic = photoOf(b, pick) || cutout(b) || b.photo, clear = !!cutout(b), groups = [...new Set(b.colours.map(kind))];
  useEffect(() => { const on = e => setPick(e.detail); addEventListener('ask-colour', on); return () => removeEventListener('ask-colour', on); }, []); // the circles in the 360 view
  const ask = () => { dispatchEvent(new CustomEvent('ask-colour', { detail: pick })); document.getElementById('enquiry').scrollIntoView(); };
  return <section className="enq hues" id="colours">
    <div className="show">
      {b.backdrop && <i className="disc" style={{ background: b.backdrop }} />}
      <img key={pic} className={clear ? 'cutout' : ''} src={asset(pic)} alt={`Yamaha ${b.name}${photoOf(b, pick) ? ` in ${pick}` : ''}`} loading="lazy" style={{ objectPosition: clear ? undefined : b.position }} />
      <div className="dark cap bare" aria-live="polite"><h3>{pick || b.name}</h3>{!photoOf(b, pick) && <p>{pick ? 'Photo of this colour coming soon' : 'Pick a colour'}</p>}</div>
    </div>
    <div className="ask"><h2>{b.colours.length > 1 ? 'Colours and variants' : 'Colour'}</h2>
      {groups.map(g => <div key={g} role="group" aria-label={g}>{groups.length > 1 && <h3>{g}</h3>}
        <div className="hue">{b.colours.filter(c => kind(c) === g).map(c => <button key={c} type="button" aria-pressed={c === pick} onClick={() => setPick(c)}><Dot colour={c} /><span>{c}</span>{!photoOf(b, c) && <small>Photo soon</small>}</button>)}</div></div>)}
      <div className="row"><button className="btn fill" type="button" onClick={ask}>{pick ? 'Enquire about this colour' : 'Enquire'}</button></div>
    </div>
  </section>;
}
