# Wadoma admissions pilot

Next.js App Router pilot with a school landing page and a dedicated admissions route.

- `/` — admissions-first Wadoma welcome page with SVG accents, a parent enquiry overview and a floating Admissions button.
- `/admissions/` — admissions information and a simulated enquiry. Use sample details to try it.

Run `npm ci` then `npm run dev` and open http://localhost:3000. Run `npm run build` to produce a static export in `out/`.

Edit the school name, initials, and enquiry options in `app/school.js`. The school image is illustrative. Confirm the branding, entry levels and enquiry handling with the school before collecting real enquiries.
