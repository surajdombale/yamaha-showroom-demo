/* Showroom details and site-wide switches. Edit here, nothing else needs to change. */
export const SHOWROOM = {
  name: 'Yamaha Motors', town: 'Chowfula',
  hours: [['Monday to Saturday', '9:30 am to 7:30 pm'], ['Sunday', '10 am to 2 pm'], ['Service bay', 'Closed Sunday']],
  address: 'Chowfula, Taluka Daund, District Pune 412203', pin: '412203', phone: '555 0115',
  whatsapp: '', // e.g. '919876543210'. With it, enquiries open in WhatsApp ready to send
  // Opens Chowfula (Google spells it Chaufula) for now. Replace with the showroom's own Google Maps link.
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Chaufula%2C+Daund%2C+Pune+412203',
  services: [
    ['Test rides', 'Bring your driving licence. Ride any of our bikes on a town loop before you decide.'],
    ['Service bay', 'Periodic service, brakes, chain and tyres, checked before a long highway run.'],
    ['Exchange and finance', 'Old bike valued while you wait, with loan paperwork handled at one desk.'],
    ['Genuine parts', 'Spares, engine oil, helmets and riding gear over the counter.']
  ],
  route: [['Pune', 'take the Solapur road'], ['Yavat', 'straight on'], ['Chowfula', 'the showroom', 'here'], ['Patas', 'if you see this, turn back']]
};

/* false: concept demo, hidden from Google, with the "not an official site" strip.
   true: real dealer has approved it. Google may list it and the strip goes. */
export const LIVE = false;

/* Folder the site is served from (GitHub Pages uses /<repo>) and its full address. */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://surajdombale.github.io/yamaha-showroom-demo').replace(/\/$/, '');
export const asset = p => BASE + p;
export const full = p => SITE_URL + p;

/* Title, description, canonical link and share card for one page */
export const meta = (title, description, path, image = '/img/share.jpg', type = 'website') => ({
  title, description, alternates: { canonical: full(path) },
  openGraph: { title, description, url: full(path), type, siteName: SHOWROOM.name, locale: 'en_IN', images: [full(image)] },
  twitter: { card: 'summary_large_image', title, description, images: [full(image)] }
});
