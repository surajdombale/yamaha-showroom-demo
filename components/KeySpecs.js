/* Five quick facts as icon cards, taken from the bike's own specs in data/bikes.js */
const ICONS = {
  Engine: 'M5 9h3l2-2h5l2 2h2v3h2v-2h1v7h-1v-2h-2v3h-8l-2-2H7v-3H5zM10 7V5M15 7V5M8 5h9M3 10v5',
  Power: 'M13 2 5 13h6l-1 9 9-12h-6z',
  Torque: 'M19.5 12a7.5 7.5 0 1 1-2.4-5.5M18 2v5h-5M12 9.5v3l2 1.5',
  Gearbox: 'M6 6v12M12 6v12M18 6v6H6M6 4.5v0M12 4.5v0M18 4.5v0M6 19.5v0M12 19.5v0',
  ABS: 'M12 5.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM12 10a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM4.5 5a10.5 10.5 0 0 0 0 14M19.5 5a10.5 10.5 0 0 1 0 14',
};
/* "12.4 PS at 7,250 rpm" and "149 cc, air-cooled" both become a main figure and a small line */
const split = v => { const m = v.match(/^(.*?)(?:,| (?=at ))\s*(.*)$/); return m ? [m[1], m[2]] : [v, '']; };

export default function KeySpecs({ bike }) {
  const specs = Object.fromEntries(bike.specs);
  return <section className="keys" aria-label={`${bike.name} at a glance`}><dl>{Object.keys(ICONS).filter(k => specs[k]).map(k => { const [main, sub] = split(specs[k]);
    return <div key={k}><svg width="44" height="44" viewBox="-5 -5 34 34" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[k]} /></svg><dt>{k}</dt><dd>{main}{sub && <small>{sub}</small>}</dd></div>; })}</dl></section>;
}
