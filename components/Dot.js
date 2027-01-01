import { SWATCH } from '@/data/bikes';

/* Flat colour circle. Two values in SWATCH give a circle split in half. */
export default function Dot({ colour }) {
  const [a, b = a] = [SWATCH[colour] || '#8a8f96'].flat();
  return <i className="dot" aria-hidden="true" style={{ background: a === b ? a : `linear-gradient(135deg, ${a} 50%, ${b} 50%)` }} />;
}
