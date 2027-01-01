'use client';
/* Tapping a colour fills it into the enquiry form further down the page */
export default function Colours({ colours }) {
  const ask = c => { dispatchEvent(new CustomEvent('ask-colour', { detail: c })); document.getElementById('enquiry').scrollIntoView(); };
  return <div className="chips">{colours.map(c => <button key={c} type="button" onClick={() => ask(c)}>{c}</button>)}</div>;
}
