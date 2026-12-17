# Cornell Poker Club

A responsive, dependency-free website with six pages: Home, Events, Education,
Sponsors, About, and Join CPC. The leaderboard opens the existing CPC tracker.

## Preview

Open `preview.html` directly in your browser. This generated, self-contained
preview includes all six pages and artwork, and needs no server. Navigation uses
a query parameter in this version. Rebuild it after edits with:

```sh
npm run preview
```

For the normal website with clean URLs:

```sh
npm run dev
```

Visit http://localhost:4173. To use another port: `PORT=3000 npm run dev`.
Some managed agent sessions block listening on local ports; the standalone
preview avoids this requirement.

## Build and check

Requires a current Node.js installation; no package installation is needed.

```sh
npm run check
npm run build
node scripts/serve.mjs --dist
```

Deploy the contents of `dist/` to a static host. Each route has its own
`index.html`, so no SPA rewrite is required. The site assumes deployment at the
domain root.

## Editing

- `content.js`: club links, pending club data, page titles, artwork paths.
- `app.js`: page markup, navigation, accessible guide tabs, and the pot-odds quiz.
- `styles.css`: shared desktop and mobile styles.
- `assets/artwork/`: optimized WebP crops of the original PNG mockups. The originals remain in the parent project folder.
- `assets/brands/`: CPC and sponsor logos.
- `scripts/`: development server, static build, render checks, standalone preview.

The checks render all six page templates, verify their headings and internal
links, check artwork availability, and verify the 169-cell starting-hand matrix.
They do not substitute for browser interaction or visual testing.

## Staging and content

Vercel uses the checked-in build settings. Connect this repo to Vercel and
deploy the development branch as a Preview. Keep the live domain on the
current site until the preview has been reviewed.

Update `club.meeting` once the next semester’s schedule is set. Add the next
event to `club.nextTournament` using the fields documented in `content.js`.
Home links to that same event on Events. Add the approved HTTPS registration
link to `registrationUrl` when the form is ready. The site sends visitors to
that form and never collects registration data itself.

The public CampusGroups listing supplies the board names. Confirm any changes
for the upcoming semester. The fall freeroll recap supplies the published
podium. Add official payouts and newer results once available. Other items to
confirm are e-board applications and alumni placements.


Sponsor artwork comes from [SLOWPLAY](https://www.slowplay.store/),
[Jane Street](https://www.janestreet.com/), [Susquehanna](https://sig.com/),
[Polymarket](https://polymarket.com/brand), and [Pure Poker](https://pure-poker.webflow.io/).
The [Hudson River Trading](https://commons.wikimedia.org/wiki/File:Hudson_River_Trading_Logo.svg)
and [Citadel](https://commons.wikimedia.org/wiki/File:Citadel_LLC_Logo.svg) files are
copies of company artwork archived by Wikimedia Commons.
