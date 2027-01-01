/* The sliding banner at the top of the home page. Add, remove or reorder freely.
   photo: a full photo.  position: which part to keep on computers.
   cut:   or a picture with a transparent background; it then stands on the blurred back.
   back:  small, already blurred picture that fills the space behind.
   big:   lettering shown above the heading on computers, where the bike stands on the right
          and the dark shadow (.veil in globals.css) covers the left half. */
export const SLIDES = [
  { label: 'All new R2', photo: '/img/r2/racing-blue.webp', position: '60% 40%', back: '/img/back/r2.webp', big: 'All new R2', alt: 'Blue Yamaha R2 on a race track' },
  { label: 'FZ-X', photo: '/img/fz-x/orange.webp', position: '0% 50%', back: '/img/back/fz-x.webp', big: 'FZ-X', alt: 'Orange Yamaha FZ-X parked by an old wall' },
];
