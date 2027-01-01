'use client';
import { useEffect, useRef, useState } from 'react';
import { SLIDES } from '@/data/hero';
import { asset } from '@/site.config';

/* Sliding banner. It changes by itself every 6 seconds until the visitor picks a photo with the dots,
   holds still while the mouse or keyboard is on it, and stays still for people who ask for less motion. */
export default function Hero({ children }) {
  const [at, setAt] = useState(0), [play, setPlay] = useState(false), [hold, setHold] = useState(false), touch = useRef(null), many = SLIDES.length > 1;
  useEffect(() => { setPlay(many && !matchMedia('(prefers-reduced-motion:reduce)').matches); }, []);
  useEffect(() => { if (!play || hold) return; const t = setTimeout(() => setAt(i => (i + 1) % SLIDES.length), 6000); return () => clearTimeout(t); }, [play, hold, at]);
  const go = n => setAt(i => (i + n + SLIDES.length) % SLIDES.length), now = SLIDES[at];
  const end = e => { if (touch.current === null) return; const dx = e.changedTouches[0].clientX - touch.current; touch.current = null; if (many && Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); };
  return <section className="scene hero" id="top" data-scene="top" onTouchStart={e => { touch.current = e.touches[0].clientX; }} onTouchEnd={end}
    onPointerEnter={e => e.pointerType === 'mouse' && setHold(true)} onPointerLeave={() => setHold(false)} onFocus={e => e.target.matches(':focus-visible') && setHold(true)} onBlur={() => setHold(false)}>
    <div className="photo">{SLIDES.map((s, i) => <div key={s.label} className={`slide ${i === at ? 'on' : ''}`} aria-hidden={i !== at}>
      <img className="back" src={asset(s.back)} alt="" /><img className={s.cut ? 'pic cutpic' : 'pic'} src={asset(s.cut || s.photo)} alt={s.alt} fetchPriority={i ? 'low' : 'high'} style={{ '--at': s.position }} /></div>)}<div className="veil" aria-hidden="true"><i /><i /><i /><b /></div></div>
    {now.big && <p className="big" key={now.big} aria-hidden="true">{now.big}</p>}
    <div className="frost card0"><span className="pill" key={now.label}>{now.label}</span>{children}</div>
    {many && <div className="slider" role="group" aria-label="Choose a banner photo">{SLIDES.map((s, i) => <button key={s.label} type="button" className="tick" aria-label={`Show ${s.label}`} aria-current={i === at} onClick={() => { setAt(i); setPlay(false); }}><i /></button>)}</div>}
  </section>;
}
