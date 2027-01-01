import Enquiry from '@/components/Enquiry';
import { SHOWROOM, meta } from '@/site.config';

export const metadata = meta('Get an on-road quote or book a test ride', `Ask ${SHOWROOM.name}, ${SHOWROOM.town} for an on-road quote, a test ride, an exchange value or finance on any Yamaha bike.`, '/enquire/');
export default function Enquire() { return <Enquiry as="h1" />; }
