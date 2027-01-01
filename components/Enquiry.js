'use client';
import { useEffect, useState } from 'react';
import { BIKES, cutout as cutOf, findBike, formColour } from '@/data/bikes';
import { SHOWROOM, asset } from '@/site.config';

const UNSURE = 'Not sure yet', WANTS = ['On-road quote', 'Test ride', 'Exchange my bike', 'Finance'];

/* slug: the bike this form opens with. The /enquire/ page also reads ?bike=<slug>. */
export default function Enquiry({ slug, as: H = 'h2' }) {
  const start = findBike(slug) || BIKES[0];
  const [v, setV] = useState({ name: '', phone: '', bike: start.name, colour: formColour(start), note: '', want: [WANTS[0]] }), [sent, setSent] = useState(null), [said, setSaid] = useState('');
  const put = o => setV(p => ({ ...p, ...o })), type = k => e => put({ [k]: e.target.value });
  useEffect(() => {
    const asked = !slug && findBike(new URLSearchParams(location.search).get('bike')); if (asked) put({ bike: asked.name, colour: formColour(asked) });
    const on = e => { setSent(null); put({ bike: start.name, colour: e.detail }); };
    addEventListener('ask-colour', on); return () => removeEventListener('ask-colour', on);
  }, []);
  const flip = w => put({ want: v.want.includes(w) ? v.want.filter(x => x !== w) : [...v.want, w] });
  const submit = e => { e.preventDefault(); setSaid('');
    setSent([['Bike', v.bike + (v.colour ? `, ${v.colour}` : '')], ['Interested in', v.want.join(', ')], ['Name', v.name.trim()], ['Mobile', v.phone.trim()], ['Message', v.note.trim()]].filter(x => x[1])); };
  const text = sent ? [`Enquiry for ${SHOWROOM.name}, ${SHOWROOM.town}`, ...sent.map(x => x.join(': '))].join('\n') : '';
  const copy = () => navigator.clipboard.writeText(text).then(() => setSaid('Copied'), () => setSaid('Copy is blocked here. Select the text instead.'));
  const b = BIKES.find(x => x.name === v.bike), real = b?.photo && v.colour === b.colour, cutout = !real && !!cutOf(b), pic = cutout ? cutOf(b, v.colour) : b ? b.photo : '/img/hero-mt-sunset.webp';
  return <section className="enq" id="enquiry">
    <div className="show">
      {cutout && <div className="word" aria-hidden="true">{b.name.split(' ')[0]}</div>}
      <img key={pic} className={cutout ? 'cutout' : ''} src={asset(pic)} alt={b ? `Yamaha ${b.name}` : 'Yamaha MT-15 at sunset'} loading="lazy" style={{ objectPosition: cutout ? undefined : b ? b.position : '44% 100%' }} />
      <div className={`dark cap ${cutout ? 'bare' : ''}`}><h3>{b ? b.name : 'Let us help you choose'}</h3><p>{b ? v.colour || 'Your pick' : 'Tell us how you ride'}</p></div>
      <div className="dark cap"><p style={{ margin: 0 }}>Prefer to talk? Call <b>{SHOWROOM.phone}</b></p></div>
    </div>
    <div className="ask">{sent ? <div className="sent" role="status">
      <div className="done"><svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="#fff" strokeWidth="3" aria-hidden="true"><path d="m5 14 6 6L22 7" /></svg></div>
      <h2>{v.name.trim().split(' ')[0]}, your enquiry is ready</h2>
      <dl className="receipt">{sent.map(([k, x]) => <div key={k}><dt>{k}</dt><dd>{x}</dd></div>)}</dl>
      <p>{SHOWROOM.whatsapp ? 'Send it on WhatsApp and we will reply there.' : 'This is a demo, so nothing has been sent. On the real site this goes to the showroom.'}</p>
      <div className="row">{SHOWROOM.whatsapp ? <a className="btn fill" href={`https://wa.me/${SHOWROOM.whatsapp}?text=${encodeURIComponent(text)}`}>Send on WhatsApp</a> : <button className="btn fill" type="button" onClick={copy}>Copy enquiry</button>}
        <button className="btn" type="button" onClick={() => setSent(null)}>Edit</button><span className="small">{said}</span></div></div>
    : <><div><H>Get your <span style={{ whiteSpace: 'nowrap' }}>on-road</span> quote</H><p style={{ marginTop: 12 }}>Pick a bike and leave your number. The showroom calls you back.</p></div>
      <form onSubmit={submit}>
        <fieldset><legend>Which bike?</legend><div className="tiles">{BIKES.map(x => <button key={x.slug} type="button" aria-pressed={v.bike === x.name} onClick={() => put({ bike: x.name, colour: formColour(x) })}><img className={cutOf(x) ? 'cutout' : ''} style={{ background: x.backdrop }} src={asset(x.thumb)} alt="" loading="lazy" /><span>{x.name}</span></button>)}</div>
          <div className="chips" style={{ marginTop: 10 }}><button type="button" aria-pressed={v.bike === UNSURE} onClick={() => put({ bike: UNSURE, colour: '' })}>{UNSURE}</button></div></fieldset>
        <fieldset><legend>What do you need?</legend><div className="chips">{WANTS.map(w => <button key={w} type="button" aria-pressed={v.want.includes(w)} onClick={() => flip(w)}>{w}</button>)}</div></fieldset>
        <div className="fields"><label className="line" htmlFor="e-name"><input id="e-name" type="text" placeholder=" " autoComplete="name" required maxLength={60} value={v.name} onChange={type('name')} /><span>Your name</span></label>
          <label className="line" htmlFor="e-phone"><input id="e-phone" type="tel" placeholder=" " autoComplete="tel" inputMode="tel" required pattern="[+]?[0-9 ]{10,15}" title="10-digit mobile number" value={v.phone} onChange={type('phone')} /><span>Mobile number</span></label></div>
        <label className="line" htmlFor="e-note"><textarea id="e-note" rows={1} placeholder=" " maxLength={500} value={v.note} onChange={type('note')} /><span>Message (optional)</span></label>
        <button className="btn fill go" type="submit">Request a call back</button>
      </form></>}</div>
  </section>;
}
