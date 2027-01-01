import Link from 'next/link';
import Range from '@/components/Range';
import Room from '@/components/Room';
import PostCards from '@/components/PostCards';
import { Spin } from '@/components/Card';
import { SHOWROOM, asset, meta } from '@/site.config';

const title = `Yamaha bikes in ${SHOWROOM.town}, Daund, Pune`;
export const metadata = { ...meta(title, `See the Yamaha FZ-X, FZ-S, MT-15 and R15 at ${SHOWROOM.name}, ${SHOWROOM.town}, taluka Daund. Turn a bike in 360°, compare specifications and ask for an on-road quote.`, '/'), title: { absolute: `${title} | ${SHOWROOM.name}` } };

export default function Home() {
  return <>
    <section className="scene hero" id="top" data-scene="top"><div className="photo"><img src={asset('/img/hero-r2.webp')} alt="Blue Yamaha R2 on a race track, with the words All New R2" fetchPriority="high" /></div>
      <div className="glass"><h1>Your next Yamaha is waiting in {SHOWROOM.town}</h1><p>Your new showroom in {SHOWROOM.town}. Turn a bike around on screen, pick the one you like, then come and ride it.</p>
        <div className="row"><a className="btn spin" href="#view360"><Spin />See bikes in 360°</a><Link className="btn" href="/showroom/">Visit us</Link></div></div>
      <a className="glass cue" href="#bikes">Swipe or scroll to explore<svg width="16" height="20" viewBox="0 0 16 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M8 1v16M2 11l6 6 6-6" /></svg></a></section>
    <Range /><Room />
    <PostCards title="From the blog" limit={3} />
    <section className="call"><div><h2>Ready to ride?</h2><p>Ask for an on-road quote or book a test ride.</p></div><Link className="btn light" href="/enquire/">Enquire now</Link></section>
  </>;
}
