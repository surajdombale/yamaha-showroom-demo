'use client';
import { useEffect, useRef, useState } from 'react';

const Arrow = ({ back }) => <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d={back ? 'M17 10H3M9 4l-6 6 6 6' : 'M3 10h14M11 4l6 6-6 6'} /></svg>;

/* One row of cards that moves one card at a time: side buttons (hidden at each end), mouse drag, or swipe on a phone.
   How many fit is set in globals.css (.slides): three on computers, two on tablets, one on phones. */
export default function Slider({ children, label }) {
  const row = useRef(null), drag = useRef(null), [ends, setEnds] = useState({ start: true, end: true });
  const look = () => { const r = row.current; if (r) setEnds({ start: r.scrollLeft < 4, end: r.scrollLeft > r.scrollWidth - r.clientWidth - 4 }); };
  useEffect(() => { const r = row.current, o = new ResizeObserver(look); r.scrollLeft = 0; look(); o.observe(r); return () => o.disconnect(); }, [children.length]);
  const step = () => { const [a, b] = row.current.children; return b ? b.offsetLeft - a.offsetLeft : row.current.clientWidth; };
  const to = i => row.current.scrollTo({ left: i * step(), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  const go = n => to(Math.round(row.current.scrollLeft / step()) + n);
  /* touch already scrolls by itself, so only the mouse needs help */
  const down = e => { if (e.pointerType === 'mouse' && e.button === 0) drag.current = { x: e.clientX, from: row.current.scrollLeft, moved: false }; };
  useEffect(() => {
    const move = e => { const d = drag.current; if (!d || d.done) return; const dx = e.clientX - d.x; if (!d.moved && Math.abs(dx) < 6) return;
      d.moved = true; row.current.classList.add('drag'); row.current.scrollLeft = d.from - dx; };
    const up = e => { const d = drag.current; if (!d || d.done) return; if (!d.moved) { drag.current = null; return; }
      d.done = true; const dx = e.clientX - d.x, i = d.from / step() - dx / step(); row.current.classList.remove('drag');
      to(Math.abs(dx) < 50 ? Math.round(d.from / step()) : dx < 0 ? Math.ceil(i - .1) : Math.floor(i + .1)); setTimeout(() => { drag.current = null; }); };
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    return () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
  }, []);
  return <div className="slides" role="group" aria-label={label}>
    <div className="track" ref={row} onScroll={look} onPointerDown={down} onDragStart={e => e.preventDefault()} onClickCapture={e => { if (drag.current?.moved) { e.preventDefault(); e.stopPropagation(); } }}>{children}</div>
    {!ends.start && <button className="frost step prev" type="button" aria-label="Previous bike" onClick={() => go(-1)}><Arrow back /></button>}
    {!ends.end && <button className="frost step next" type="button" aria-label="Next bike" onClick={() => go(1)}><Arrow /></button>}
  </div>;
}
