import PostCards from '@/components/PostCards';
import { SHOWROOM, meta } from '@/site.config';

export const metadata = meta('Blog: choosing and buying a Yamaha', `Plain advice on choosing a Yamaha bike, comparing models and test rides, from ${SHOWROOM.name}, ${SHOWROOM.town}.`, '/blog/');
export default function Blog() { return <PostCards as="h1" title="Blog" intro="Plain advice on choosing, comparing and buying a bike." />; }
