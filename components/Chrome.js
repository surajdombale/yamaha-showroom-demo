'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { SHOWROOM } from '@/site.config';

const LINKS = [['/bikes/', 'Bikes'], ['/showroom/', 'Showroom'], ['/blog/', 'Blog'], ['/enquire/', 'Enquire']];

/* Top bar, plus the scroll-linked effects: the red progress line and the photo reveals */
export default function Chrome() {
  const path = usePathname();
  useEffect(() => {
    let id = 0; const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const c01 = x => Math.max(0, Math.min(1, x)), root = document.documentElement;
    const run = () => { id = 0; const H = innerHeight;
      root.style.setProperty('--page', c01(scrollY / Math.max(1, root.scrollHeight - H)));
      if (!calm) for (const s of document.querySelectorAll('[data-scene]')) { const r = s.getBoundingClientRect();
        s.style.setProperty('--in', s.dataset.scene === 'top' ? 1 : c01((H - r.top) / (H * .75)).toFixed(3));
        s.style.setProperty('--out', c01((H * .6 - r.bottom) / (H * .6)).toFixed(3)); } };
    const ask = () => { id = id || requestAnimationFrame(run); };
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); run();
    return () => { removeEventListener('scroll', ask); removeEventListener('resize', ask); cancelAnimationFrame(id); };
  }, [path]);
  return <nav aria-label="Main"><Link href="/">{SHOWROOM.name}</Link>
    <ul>{LINKS.map(([to, t]) => <li key={to}><Link href={to} aria-current={path.startsWith(to) || path + '/' === to ? 'page' : undefined}>{t}</Link></li>)}</ul><i /></nav>;
}
