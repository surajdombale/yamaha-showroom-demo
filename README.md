# Yamaha showroom demo

Design concept for a new motorcycle showroom in Chowfula, Pune district. Not an official Yamaha website and not endorsed by Yamaha Motor Co., Ltd. Showroom name, phone and hours are samples.

Next.js, exported as plain static files.

- `npm install`, then `npm run dev` to work on it, `npm run build` to create `out/`
- `data/bikes.js`: add a bike here and it gets its own page
- `data/posts.js`: add a blog post here and it gets its own page
- `site.config.js`: showroom details, and `LIVE` to switch off demo mode and let Google list the site

Hosting: GitHub Pages through `.github/workflows/deploy.yml`, or any static host with build command `npm run build` and output folder `out` (set `NEXT_PUBLIC_SITE_URL` to the site's address).
