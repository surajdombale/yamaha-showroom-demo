/* Blog posts. Add one object at the top and it gets its own page at /blog/<slug>/.
   parts: [heading, paragraph or list, ...]. compare: two bike slugs for a table.
   Every figure comes from data/bikes.js. */
export const POSTS = [
  {
    slug: 'fz-x-hybrid-vs-fz-s-fi-hybrid', date: '2027-01-01', image: '/img/fz-side.webp', position: '50% 55%',
    title: 'FZ-X Hybrid or FZ-S Fi Hybrid: which one suits you?',
    summary: 'Both have the same 149 cc hybrid engine. The tank, the seat and the shape decide it.',
    bikes: ['yamaha-fz-x-hybrid', 'yamaha-fz-s-fi-hybrid'], compare: ['yamaha-fz-x-hybrid', 'yamaha-fz-s-fi-hybrid'],
    parts: [
      ['The engine is the same', 'Both bikes use a 149 cc air-cooled engine that makes 12.4 PS and 13.3 Nm through a 5-speed gearbox. Both can stop the engine at a signal and start it again. So do not choose between them on power.'],
      ['Choose the FZ-S for longer gaps between fuel stops', 'The FZ-S carries 13 litres and the FZ-X carries 10. With the same engine, those extra 3 litres mean fewer stops if you ride between villages, Daund and Pune through the week.', 'Its seat is also 20 mm lower, at 790 mm, and the bike is 3 kg lighter. That helps if you want both feet flat on the ground in traffic.'],
      ['Choose the FZ-X for the look', 'The FZ-X has a round headlamp, a retro tank and a relaxed shape. If you want a bike that does not look like every other one in the parking, this is it. Check the 810 mm seat height for yourself before you decide.'],
      ['How to decide in ten minutes', 'Sit on both, one after the other, in the shoes you normally ride in. Put both feet down. Then ride both on the same road. You will usually know by the second bike.']
    ]
  },
  {
    slug: 'mt-15-vs-r15', date: '2027-01-01', image: '/img/mt15-road.webp', position: '50% 84%',
    title: 'MT-15 V2 or R15 V4: same power, two very different rides',
    summary: 'Both make 18.4 PS from a 155 cc engine. The riding position is the real difference.',
    bikes: ['yamaha-mt-15-v2', 'yamaha-r15-v4'], compare: ['yamaha-mt-15-v2', 'yamaha-r15-v4'],
    parts: [
      ['On paper they are almost twins', 'Each has a 155 cc liquid-cooled engine, 18.4 PS at 10,000 rpm and a 6-speed gearbox. Both weigh 141 kg with a full tank and both have dual channel ABS. Torque differs by only 0.1 Nm.'],
      ['The MT-15 sits you up', 'The MT-15 is a naked bike, so there is no fairing and you sit more upright. That suits city traffic, short daily trips and riders who carry someone often.'],
      ['The R15 leans you forward', 'The R15 has a full fairing that takes some wind off you at highway speed, and a sportier crouch. It feels right on an open road, but it puts more weight on your wrists in slow traffic. It also carries 11 litres, one more than the MT-15.'],
      ['Our advice', 'If most of your riding is in town, start with the MT-15. If you ride the highway often and love the sports look, start with the R15. Ride both for at least ten minutes, because the riding position only shows itself after a while.']
    ]
  },
  {
    slug: 'test-ride-checklist', date: '2027-01-01', image: '/img/local-r15-road.webp', position: '50% 97%',
    title: 'Test ride checklist: what to check before you book a bike',
    summary: 'A test ride is short. Here is how to use every minute of it.',
    bikes: ['yamaha-fz-x-hybrid', 'yamaha-fz-s-fi-hybrid', 'yamaha-mt-15-v2', 'yamaha-r15-v4'],
    parts: [
      ['Before you come', ['Carry your driving licence.', 'Wear closed shoes and bring your own helmet.', 'If you usually ride with someone, bring them along.', 'Write down two bikes you want to compare, not five.']],
      ['Before you start the engine', ['Sit on the bike and put both feet down.', 'Turn the handlebar fully left and right. Your hands should not touch the tank or your knees.', 'Reach the clutch and brake levers without stretching.', 'Adjust the mirrors, then check what you can see.']],
      ['While you ride', ['Ride slowly first and feel where the clutch bites.', 'Brake gently, then a little harder on a clear stretch.', 'Go over one speed breaker to feel the suspension.', 'Listen for anything that rattles.']],
      ['Before you pay a booking amount', 'Ask for the on-road price in writing, with registration, insurance and accessories shown separately. Ask which colours are in stock, how long delivery takes, and what the first service covers.']
    ]
  }
];
export const findPost = slug => POSTS.find(p => p.slug === slug);
export const day = d => new Date(d + 'T00:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
