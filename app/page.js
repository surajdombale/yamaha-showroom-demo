import Link from 'next/link';
import Hero from '@/components/Hero';
import Range from '@/components/Range';
import Room from '@/components/Room';
import { Spin } from '@/components/Card';
import { SHOWROOM, meta } from '@/site.config';

const title = `Yamaha bikes in ${SHOWROOM.town}, Daund, Pune`;
export const metadata = { ...meta(title, `See the Yamaha FZ-X, FZ-S, MT-15, R15 and R2 at ${SHOWROOM.name}, ${SHOWROOM.town}, taluka Daund. Turn a bike in 360°, compare specifications and ask for an on-road quote.`, '/'), title: { absolute: `${title} | ${SHOWROOM.name}` } };

export default function Home() {
  return <>
    <Hero><h1>Your next Yamaha is waiting in {SHOWROOM.town}</h1><p>Your new showroom in {SHOWROOM.town}. Turn a bike around on screen, pick the one you like, then come and ride it.</p>
      <div className="row"><a className="btn fill spin" href="#view360"><Spin />See bikes in 360°</a><Link className="btn" href="/showroom/">Visit us</Link></div></Hero>
    <Range slide /><Room />
    <section className="call"><div><h2>Ready to ride?</h2><p>Ask for an on-road quote or book a test ride.</p></div><Link className="btn light" href="/enquire/">Enquire now</Link></section>
  </>;
}
