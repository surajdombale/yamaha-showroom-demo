/* Every bike on the site. Add one object here and it gets a card, a place in
   the filters and the enquiry form, and its own page at /bikes/<slug>/.

   frames: ordered photos covering one full turn, on a transparent background.
           Do not repeat the first photo at the end. Put them in
           public/img/<folder>/ as 01.webp, 02.webp ... and write
           frames: turn('<folder>', 40) with your own number of photos.
   photo:  shown while a bike has no frames yet. back: small blurred picture behind it.
           A bike can have both: photo in the 360 view for its main colour, cut on the cards and
           the enquiry form. cutColour: the colour of that cut picture, if it is not the main one.
   cut:    instead of photo, one picture with a transparent background. The bike then
           stands in the dark room. backdrop: lighter grey behind a dark bike.
   looks:  with cut, one transparent picture per colour, written as 'Colour name': 'file'.
           The colour circles in the 360 view switch between them.
   card, thumb: pictures for the card and the enquiry form.
   price:  ex-showroom price in rupees. prices: for colours that cost more or less.
           quick: price of a colour with the quick shifter. Shown only on the bike's own page.
   Figures and colours are from yamaha-motor-india.com, read on 1 January 2027. */
const turn = (folder, total, ext = 'webp', pad = 2) =>
  Array.from({ length: total }, (_, i) => `/img/${folder}/${String(i + 1).padStart(pad, '0')}.${ext}`);

export const BIKES = [
  { slug: 'yamaha-fz-x-hybrid', thumb: '/img/thumb/fz-x.webp', name: 'FZ-X Hybrid', colour: 'Matte Titan', price: 148170, frames: turn('fzx-360', 40),
    startFrame: 1,         // 0 is the first photo
    dragDirection: -1,     // 1 if the bike turns against the finger
    series: 'FZ series', type: 'Neo-retro', line: 'Retro looks, hybrid engine, relaxed seat.',
    intro: 'A round-headlamp retro bike with a hybrid engine that stops at signals and starts again by itself.',
    trio: [['Engine', '149 cc'], ['Power', '12.4 PS'], ['Torque', '13.3 Nm']],
    specs: [['Engine', '149 cc, air-cooled, 2-valve'], ['Power', '12.4 PS at 7,250 rpm'], ['Torque', '13.3 Nm at 5,500 rpm'], ['Gearbox', '5-speed'], ['Brakes', 'Disc front 282 mm, disc rear 220 mm'], ['ABS', 'Single channel, front'], ['Weight, fuel tank full', '141 kg'], ['Fuel tank', '10 litres'], ['Seat height', '810 mm']],
    plus: ['Hybrid engine with stop and start', 'Colour TFT screen with navigation', 'Traction control'],
    colours: ['Matte Titan'] },
  { slug: 'yamaha-fz-s-fi-hybrid', thumb: '/img/thumb/fz-s.webp', name: 'FZ-S Fi Hybrid', colour: 'Matte Black', price: 144660, cut: '/img/fz-s/matte-black.webp',
    looks: { 'Matte Black': '/img/fz-s/matte-black.webp', 'Ice Storm': '/img/fz-s/ice-storm.webp', 'Cyan Metallic Grey': '/img/fz-s/cyan-metallic-grey.webp' }, share: '/img/fz-s/share.jpg', backdrop: '#646a73',
    series: 'FZ series', type: 'Street', line: 'The everyday street bike, now hybrid.',
    intro: 'The familiar FZ street shape with the hybrid engine, a bigger 13-litre tank and the lowest seat of these bikes.',
    trio: [['Engine', '149 cc'], ['Power', '12.4 PS'], ['Torque', '13.3 Nm']],
    specs: [['Engine', '149 cc, air-cooled, 2-valve'], ['Power', '12.4 PS at 7,250 rpm'], ['Torque', '13.3 Nm at 5,500 rpm'], ['Gearbox', '5-speed'], ['Brakes', 'Disc front 282 mm, disc rear 220 mm'], ['ABS', 'Single channel, front'], ['Weight, fuel tank full', '138 kg'], ['Fuel tank', '13 litres'], ['Seat height', '790 mm']],
    plus: ['Hybrid engine with stop and start', 'Colour TFT screen with navigation', 'Traction control'],
    colours: ['Ice Storm', 'Cyan Metallic Grey', 'Matte Black'] },
  { slug: 'yamaha-mt-15-v2', thumb: '/img/thumb/mt-15.webp', name: 'MT-15 V2', colour: 'Metallic Black', price: 169400,
    prices: { 'Metallic Silver Cyan': 170300, 'Ice Storm DLX': 180520, 'Vivid Violet Metallic DLX': 180520, 'Metallic Black DLX': 180520, 'Ice Fluo Vermillion DLX': 180520, 'Monster Energy MotoGP Edition': 171800 },
    cut: '/img/mt-15/mt-15-v2.webp', looks: { 'Metallic Silver Cyan': '/img/mt-15/metallic-silver-cyan.webp', 'Metallic Black DLX': '/img/mt-15/metallic-black-dlx.webp',
      'Ice Storm DLX': '/img/mt-15/ice-storm-dlx.webp', 'Vivid Violet Metallic DLX': '/img/mt-15/vivid-violet-metallic-dlx.webp',
      'Ice Fluo Vermillion DLX': '/img/mt-15/ice-fluo-vermillion-dlx.webp', 'Monster Energy MotoGP Edition': '/img/mt-15/motogp-edition.webp' }, share: '/img/mt-15/share.jpg', backdrop: '#646a73',
    series: 'MT series', type: 'Hyper naked', line: 'Upright, light and quick off the line.',
    intro: 'A naked street bike with a liquid-cooled 155 cc engine, six gears and an upright riding position.',
    trio: [['Engine', '155 cc'], ['Power', '18.4 PS'], ['Torque', '14.1 Nm']],
    specs: [['Engine', '155 cc, liquid-cooled, 4-valve'], ['Power', '18.4 PS at 10,000 rpm'], ['Torque', '14.1 Nm at 7,500 rpm'], ['Gearbox', '6-speed'], ['Brakes', 'Disc front 282 mm, disc rear 220 mm'], ['ABS', 'Dual channel'], ['Weight, fuel tank full', '141 kg'], ['Fuel tank', '10 litres'], ['Seat height', '810 mm']],
    plus: ['Variable valve engine (VVA)', 'Assist and slipper clutch', 'Upside-down front forks', 'Traction control on DLX colours'],
    colours: ['Metallic Black', 'Metallic Silver Cyan', 'Ice Storm DLX', 'Vivid Violet Metallic DLX', 'Metallic Black DLX', 'Ice Fluo Vermillion DLX', 'Monster Energy MotoGP Edition'] },
  { slug: 'yamaha-r15-v4', thumb: '/img/thumb/r15.webp', name: 'R15 V4', colour: 'Metallic Black', price: 179170, prices: { 'Monster Energy MotoGP Edition': 180370 },
    quick: { 'Matte Pearl White': 183820, 'Racing Blue': 183820, 'Intensity White': 183820 },
    cut: '/img/r15/r15-v4.webp', looks: { 'Matte Pearl White': '/img/r15/matte-pearl-white.webp',
      'Racing Blue': '/img/r15/racing-blue.webp', 'Intensity White': '/img/r15/intensity-white.webp',
      'Dark Knight': '/img/r15/dark-knight.webp', 'Monster Energy MotoGP Edition': '/img/r15/motogp-edition.webp' }, share: '/img/r15/share.jpg', backdrop: '#646a73',
    series: 'R series', type: 'Supersport', line: 'Full fairing, track looks, six gears.',
    intro: 'A fully faired sports bike with a liquid-cooled 155 cc engine, six gears and traction control.',
    trio: [['Engine', '155 cc'], ['Power', '18.4 PS'], ['Torque', '14.2 Nm']],
    specs: [['Engine', '155 cc, liquid-cooled, 4-valve'], ['Power', '18.4 PS at 10,000 rpm'], ['Torque', '14.2 Nm at 7,500 rpm'], ['Gearbox', '6-speed'], ['Brakes', 'Disc front 282 mm, disc rear 220 mm'], ['ABS', 'Dual channel'], ['Weight, fuel tank full', '141 kg'], ['Fuel tank', '11 litres'], ['Seat height', '815 mm']],
    plus: ['Variable valve engine (VVA)', 'Assist and slipper clutch', 'Traction control', 'Quick shifter on some colours'],
    colours: ['Metallic Black', 'Matte Pearl White', 'Racing Blue', 'Intensity White', 'Dark Knight', 'Monster Energy MotoGP Edition'] },
  /* R2 prices: Racing Blue and Matte White Pearl come with the quick shifter, Metallic Grey is the R2M */
  { slug: 'yamaha-r2', thumb: '/img/thumb/r2.webp', name: 'R2', colour: 'Racing Blue', price: 243190, prices: { 'Metallic Black': 234090, 'Dark Bluish Grey': 234090, 'Metallic Grey': 256840 },
    cut: '/img/r2/metallic-grey.webp', cutColour: 'Metallic Grey', looks: { 'Racing Blue': '/img/r2/racing-blue-cut.webp', 'Matte White Pearl': '/img/r2/matte-white-pearl.webp', 'Metallic Black': '/img/r2/metallic-black.webp', 'Dark Bluish Grey': '/img/r2/dark-bluish-grey.webp', 'Metallic Grey': '/img/r2/metallic-grey.webp' }, backdrop: '#646a73', share: '/img/share.jpg',
    series: 'R series', type: 'Supersport', line: 'The new 204 cc R bike, above the R15.',
    intro: 'Yamaha’s new supersport with a liquid-cooled 204 cc engine, upside-down front forks and three riding modes.',
    trio: [['Engine', '204 cc'], ['Power', '26.5 PS'], ['Torque', '19.1 Nm']],
    specs: [['Engine', '204 cc, liquid-cooled, 4-valve'], ['Power', '26.5 PS at 10,000 rpm'], ['Torque', '19.1 Nm at 8,000 rpm'], ['Gearbox', '6-speed'], ['Brakes', 'Disc front 282 mm, disc rear 220 mm'], ['ABS', 'Dual channel'], ['Weight, fuel tank full', '149 kg (150 kg with quick shifter)'], ['Fuel tank', '12 litres'], ['Seat height', '810 mm']],
    plus: ['Three riding modes', 'Traction control', 'Colour TFT screen with Y-Connect', 'Up and down quick shifter, not on Metallic Black or Dark Bluish Grey'],
    colours: ['Racing Blue', 'Matte White Pearl', 'Metallic Black', 'Dark Bluish Grey', 'Metallic Grey'] }
];

/* Circle for each colour name: one value, or two for a split circle.
   Close matches chosen by eye, not official Yamaha paint codes. */
export const SWATCH = {
  'Matte Titan': '#8f917f', 'Matte Black': '#3d3e41', 'Ice Storm': ['#d4d6d8', '#3b82d6'], 'Cyan Metallic Grey': ['#55585c', '#22b8d6'],
  'Metallic Black': '#17181a', 'Metallic Silver Cyan': ['#bfc4c8', '#35b6c9'], 'Ice Storm DLX': ['#d4d6d8', '#3b82d6'], 'Vivid Violet Metallic DLX': '#54348c',
  'Metallic Black DLX': ['#17181a', '#e5392f'], 'Ice Fluo Vermillion DLX': ['#d4d6d8', '#ff4a26'], 'Monster Energy MotoGP Edition': ['#17181a', '#7ac626'],
  'Matte Pearl White': ['#e6e3dc', '#2f5fb8'], 'Racing Blue': '#1d4fb8', 'Intensity White': ['#f6f7f8', '#e5392f'], 'Dark Knight': '#2b2c30',
  'Matte White Pearl': '#e9e7e1', 'Dark Bluish Grey': ['#565a69', '#c9243f'], 'Metallic Grey': ['#c3c6ca', '#4b50c8'],
};

/* Yamaha's list prices for Maharashtra, from yamaha-motor-india.com. Update the date with the prices. */
export const PRICE_DATE = 'January 2027';
export const rupees = n => `₹${n.toLocaleString('en-IN')}`;

/* The picture of one colour, if there is a photo of it */
export const photoOf = (b, colour) => b.looks?.[colour] || (colour && colour === b.colour ? b.photo || cutout(b) : undefined);
/* The transparent picture of a bike, if it has one */
export const cutout = (b, colour) => b?.looks?.[colour] || b?.cut || b?.frames?.[6];
/* The colour the enquiry form starts with, so that it matches the picture */
export const formColour = b => b.cutColour || b.colour || '';
export const findBike = slug => BIKES.find(b => b.slug === slug);
