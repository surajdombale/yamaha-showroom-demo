/* Every bike on the site. Add one object here and it gets a card, a place in
   the filters and the enquiry form, and its own page at /bikes/<slug>/.

   frames: ordered photos covering one full turn, on a transparent background.
           Do not repeat the first photo at the end. Put them in
           public/img/<folder>/ as 01.webp, 02.webp ... and write
           frames: turn('<folder>', 40) with your own number of photos.
   photo:  shown while a bike has no frames yet.
   card, thumb: pictures for the card and the enquiry form.
   Figures and colours are from yamaha-motor-india.com, read on 1 January 2027. */
const turn = (folder, total, ext = 'webp', pad = 2) =>
  Array.from({ length: total }, (_, i) => `/img/${folder}/${String(i + 1).padStart(pad, '0')}.${ext}`);

export const BIKES = [
  { slug: 'yamaha-fz-x-hybrid', thumb: '/img/thumb/fz-x.webp', name: 'FZ-X Hybrid', colour: 'Matte Titan', frames: turn('fzx-360', 40),
    startFrame: 1,         // 0 is the first photo
    dragDirection: -1,     // 1 if the bike turns against the finger
    series: 'FZ series', type: 'Neo-retro', line: 'Retro looks, hybrid engine, relaxed seat.',
    intro: 'A round-headlamp retro bike with a hybrid engine that stops at signals and starts again by itself.',
    trio: [['Engine', '149 cc'], ['Power', '12.4 PS'], ['Torque', '13.3 Nm']],
    specs: [['Engine', '149 cc, air-cooled, 2-valve'], ['Power', '12.4 PS at 7,250 rpm'], ['Torque', '13.3 Nm at 5,500 rpm'], ['Gearbox', '5-speed'], ['Brakes', 'Disc front 282 mm, disc rear 220 mm'], ['ABS', 'Single channel, front'], ['Weight, fuel tank full', '141 kg'], ['Fuel tank', '10 litres'], ['Seat height', '810 mm']],
    plus: ['Hybrid engine with stop and start', 'Colour TFT screen with navigation', 'Traction control'],
    colours: ['Matte Titan'] },
  { slug: 'yamaha-fz-s-fi-hybrid', thumb: '/img/thumb/fz-s.webp', name: 'FZ-S Fi Hybrid', photo: '/img/fz-side.webp', position: '50% 55%', zoom: 1.14,
    series: 'FZ series', type: 'Street', card: '/img/card/fz-s.webp', line: 'The everyday street bike, now hybrid.',
    intro: 'The familiar FZ street shape with the hybrid engine, a bigger 13-litre tank and the lowest seat of these four bikes.',
    trio: [['Engine', '149 cc'], ['Power', '12.4 PS'], ['Torque', '13.3 Nm']],
    specs: [['Engine', '149 cc, air-cooled, 2-valve'], ['Power', '12.4 PS at 7,250 rpm'], ['Torque', '13.3 Nm at 5,500 rpm'], ['Gearbox', '5-speed'], ['Brakes', 'Disc front 282 mm, disc rear 220 mm'], ['ABS', 'Single channel, front'], ['Weight, fuel tank full', '138 kg'], ['Fuel tank', '13 litres'], ['Seat height', '790 mm']],
    plus: ['Hybrid engine with stop and start', 'Colour TFT screen with navigation', 'Traction control'],
    colours: ['Ice Storm', 'Cyan Metallic Grey', 'Matte Black'] },
  { slug: 'yamaha-mt-15-v2', thumb: '/img/thumb/mt-15.webp', name: 'MT-15 V2', photo: '/img/mt15-road.webp', position: '50% 84%',
    series: 'MT series', type: 'Hyper naked', card: '/img/card/mt-15.webp', line: 'Upright, light and quick off the line.',
    intro: 'A naked street bike with a liquid-cooled 155 cc engine, six gears and an upright riding position.',
    trio: [['Engine', '155 cc'], ['Power', '18.4 PS'], ['Torque', '14.1 Nm']],
    specs: [['Engine', '155 cc, liquid-cooled, 4-valve'], ['Power', '18.4 PS at 10,000 rpm'], ['Torque', '14.1 Nm at 7,500 rpm'], ['Gearbox', '6-speed'], ['Brakes', 'Disc front 282 mm, disc rear 220 mm'], ['ABS', 'Dual channel'], ['Weight, fuel tank full', '141 kg'], ['Fuel tank', '10 litres'], ['Seat height', '810 mm']],
    plus: ['Variable valve engine (VVA)', 'Assist and slipper clutch', 'Upside-down front forks', 'Traction control on DLX colours'],
    colours: ['Metallic Black', 'Metallic Silver Cyan', 'Ice Storm DLX', 'Vivid Violet Metallic DLX', 'Metallic Black DLX', 'Ice Fluo Vermillion DLX', 'Monster Energy MotoGP Edition'] },
  { slug: 'yamaha-r15-v4', thumb: '/img/thumb/r15.webp', name: 'R15 V4', photo: '/img/local-r15-road.webp', position: '50% 97%',
    series: 'R series', type: 'Supersport', card: '/img/card/r15.webp', line: 'Full fairing, track looks, six gears.',
    intro: 'A fully faired sports bike with a liquid-cooled 155 cc engine, six gears and traction control.',
    trio: [['Engine', '155 cc'], ['Power', '18.4 PS'], ['Torque', '14.2 Nm']],
    specs: [['Engine', '155 cc, liquid-cooled, 4-valve'], ['Power', '18.4 PS at 10,000 rpm'], ['Torque', '14.2 Nm at 7,500 rpm'], ['Gearbox', '6-speed'], ['Brakes', 'Disc front 282 mm, disc rear 220 mm'], ['ABS', 'Dual channel'], ['Weight, fuel tank full', '141 kg'], ['Fuel tank', '11 litres'], ['Seat height', '815 mm']],
    plus: ['Variable valve engine (VVA)', 'Assist and slipper clutch', 'Traction control', 'Quick shifter on some colours'],
    colours: ['Metallic Black', 'Matte Pearl White', 'Racing Blue', 'Intensity White', 'Dark Knight', 'Monster Energy MotoGP Edition'] }
];

export const findBike = slug => BIKES.find(b => b.slug === slug);
