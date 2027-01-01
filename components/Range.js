'use client';
import { useState } from 'react';
import Card from './Card';
import { BIKES } from '@/data/bikes';

const ALL = 'All bikes', SERIES = [ALL, ...new Set(BIKES.map(b => b.series))];
export default function Range({ title = 'Find your Yamaha', as: H = 'h2', intro }) {
  const [pick, setPick] = useState(ALL);
  return <section className="range" id="bikes"><div className="head"><div><H>{title}</H>{intro && <p style={{ marginTop: 12 }}>{intro}</p>}</div>
      <div className="chips" role="group" aria-label="Filter bikes">{SERIES.map(x => <button key={x} type="button" aria-pressed={pick === x} onClick={() => setPick(x)}>{x}</button>)}</div></div>
    <div className="cards">{BIKES.filter(b => pick === ALL || b.series === pick).map(b => <Card key={b.slug} bike={b} />)}</div></section>;
}
