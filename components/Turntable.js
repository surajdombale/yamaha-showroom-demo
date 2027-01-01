'use client';
import { useEffect, useRef, useState } from 'react';
import { asset } from '@/site.config';

const dpr = () => Math.min(devicePixelRatio || 1, 2);

/* A canvas that keeps its pixels matched to its size and calls paint() on change */
function useCanvas(paint, deps) {
  const ref = useRef(), fn = useRef(paint); fn.current = paint;
  useEffect(() => {
    const c = ref.current, fit = () => { c.width = Math.round(c.clientWidth * dpr()); c.height = Math.round(c.clientHeight * dpr()); fn.current(c); };
    const ro = new ResizeObserver(fit); ro.observe(c); return () => ro.disconnect();
  }, []);
  useEffect(() => { if (ref.current.width) fn.current(ref.current); }, deps);
  return ref;
}

/* 360 view. It moves only when the visitor moves it. */
const decoded = new Map();     // finished photos per bike, so coming back is instant
export default function Turntable({ bike, corner }) {
  const { frames, startFrame = 0, dragDirection = 1 } = bike, count = frames.length;
  if (!decoded.has(bike.slug)) decoded.set(bike.slug, []);
  const ready = decoded.get(bike.slug);
  const [f, setF] = useState(startFrame), [load, setLoad] = useState({ done: 0, failed: 0 });
  const box = useRef(), pos = useRef(startFrame), drag = useRef(null);

  useEffect(() => { // download and decode every photo into its own canvas, so turning never flashes
    let live = true, at = 0; const order = [startFrame];
    setLoad({ done: ready.filter(Boolean).length, failed: 0 });
    for (const gap of [8, 4, 2, 1]) for (let i = 0; i < count; i += gap) if (!order.includes(i)) order.push(i);
    const work = async () => { while (live && at < order.length) { const i = order[at++]; if (ready[i]) continue; const im = new Image();
      try { im.src = asset(frames[i]); await im.decode(); const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; c.getContext('2d').drawImage(im, 0, 0);
        ready[i] = c; if (live) setLoad(l => ({ ...l, done: l.done + 1 })); }
      catch { if (live) setLoad(l => ({ ...l, failed: l.failed + 1 })); } } };
    const io = new IntersectionObserver(e => { if (e[0].isIntersecting) { io.disconnect(); for (let n = 0; n < 6; n++) work(); } }, { rootMargin: '600px' }); io.observe(box.current);
    return () => { live = false; io.disconnect(); };
  }, []);

  const wrap = v => ((v % count) + count) % count;
  const go = v => { pos.current = wrap(v); setF(wrap(Math.round(pos.current))); };
  const ref = useCanvas(c => { // closest loaded photo, standing on the floor grid
    let im; for (let d = 0; d < count && !im; d++) im = ready[wrap(f + d)] || ready[wrap(f - d)];
    if (!im) return; const x = c.getContext('2d'), phone = c.clientWidth <= 700, room = c.height * (phone ? .62 : .93);
    const k = Math.min(c.width * (phone ? 1.12 : 1) / im.width, room / im.height), w = im.width * k, h = im.height * k;
    x.imageSmoothingQuality = 'high'; x.clearRect(0, 0, c.width, c.height); x.drawImage(im, (c.width - w) / 2, phone ? c.height * .76 - h * .89 : c.height * .9 - h * .89, w, h);
  }, [f, load.done]);

  const down = e => { if (e.button) return; e.currentTarget.setPointerCapture(e.pointerId); drag.current = e.clientX; };
  const move = e => { if (drag.current === null) return; const dx = e.clientX - drag.current; if (!dx) return; drag.current = e.clientX; go(pos.current + dx / Math.min(box.current.clientWidth, 900) * count * dragDirection); };
  const up = () => { drag.current = null; };
  const key = e => { const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (n) { e.preventDefault(); go(f + n); } };
  const part = (load.done + load.failed) / count, deg = Math.round(f / count * 360);
  return <><div className="stage" ref={box} tabIndex={0} role="slider" aria-label={`Turn the ${bike.name}`} aria-valuemin={0} aria-valuemax={360} aria-valuenow={deg} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key}><canvas ref={ref} /></div>
    {corner(load.failed === count ? 'The photos could not be loaded' : 'Drag to turn')}
    <div className="nudge dark" style={{ position: 'absolute' }} data-nudge=""><button type="button" aria-label="Previous photo" onClick={() => go(f - 1)}>←</button><b>{deg}°</b><button type="button" aria-label="Next photo" onClick={() => go(f + 1)}>→</button></div>
    {part > 0 && part < 1 && <div className="loadbar" role="progressbar" aria-label="Loading photos" style={{ transform: `scaleX(${part})` }} />}</>;
}
