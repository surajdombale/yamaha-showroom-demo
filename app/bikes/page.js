import Range from '@/components/Range';
import { SHOWROOM, meta } from '@/site.config';

export const metadata = meta('Yamaha motorcycles: FZ, MT and R series', `All Yamaha bikes at ${SHOWROOM.name}, ${SHOWROOM.town}: FZ-X Hybrid, FZ-S Fi Hybrid, MT-15 V2, R15 V4 and R2, with engine, power and torque side by side.`, '/bikes/');
export default function Bikes() {
  return <Range as="h1" title="Yamaha bikes" intro="Filter by series, then open a bike to see its photos, colours and full specifications." />;
}
