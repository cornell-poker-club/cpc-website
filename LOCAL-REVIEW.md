# Round 4 local acceptance — January 1, 2027

Owner approved the editorial design and requested the local photography
wireframe. The production build without approved photographs remains
placeholder-free. Leadership approval still precedes any publication.

- `npm run check`: six rendered pages (including the 404), local server in
  source, built and wireframe modes, internal links, redirects, image files,
  current/pending tournament and applications, all board portraits or text
  fallback, and production exclusion of placeholders.
- Chrome: all six routes at 1440, 768, 390 and 320 CSS pixels. All 24 page
  checks passed for no horizontal overflow, loaded typefaces and flush tab
  band. Home has three photo slots, About has 17 (11 headshots, six club
  photos). Tested both legacy route redirects and a keyboard FAQ toggle.
  No external network requests were observed.
- Compared each generated main section to the Round 4 prototype. Only the
  approved consolidated tournament TBA wording and whitespace between
  adjacent buttons differ. Original guide files, crest and sponsor assets
  are unchanged.
- Retained local font licenses. No analytics, client JavaScript, forms or
  third-party embeds. Real photo permission, current sponsor status,
  semester schedule and public wording remain leadership checks.
- Safari, Firefox, physical phones and human screen-reader use have not yet
  been tested on this implementation. Duet's automated axe results apply to
  its prototype, not a fresh independent review of this branch.

Run `npm run wireframe` for the photo-layout preview. Run `npm run preview`
for the production-like build with no placeholder photographs.

## January 1 education and navigation cleanup

The six original lesson files are unchanged. The new separate chapter pages, author,
legacy guide redirect, single Join CPC action, noindex wireframe and production
separation passed the full build and routing checks. Chrome passed 40 viewport
checks at 1440, 768, 390 and 320 pixels before the final index alignment refinement;
full build checks passed again afterward. No publication.
