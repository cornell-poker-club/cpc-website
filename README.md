# Cornell Poker Club website

A static website for the club. Node builds the site from HTML and JavaScript templates. No
packages need to be installed.

## Edit and preview

Use Node.js 22 or newer. Pushing to `main` deploys to production. Obtain CPC leadership approval before publishing.

```sh
npm run dev
```

Open [localhost:4173](http://localhost:4173). Save your edits and refresh the page.
Restart the server after changing `pages.js`, `content.js`, or `education.js`. To preview the
actual build output instead, run `npm run preview`. Both commands use port 4173 by default.
Set `PORT=3000` before the command to change it. For the local-only photo layout, run
`npm run wireframe`. It uses the same templates with labeled placeholders, never real photos.
The production build excludes this mode and its graphics.

For reviewing candidate photographs locally, run `npm run photo-preview`. Place WebP files and
`manifest.json` in the ignored `.local/photo-preview/` directory. The manifest follows the same
photo structure as `photos.js`, using URLs `/preview-photos/<lowercase-slug>.webp`; optional
`previewPartialBoard: true` permits initials for missing portraits. The server binds localhost,
marks responses noindex, and serves only explicitly listed WebP files. Never commit the directory
or copy it to production assets. Publish only explicitly approved, metadata-stripped copies through `assets/photos/` and `photos.js`.
Restart the preview after manifest or template changes.

| File | What to edit |
| --- | --- |
| `content.js` | Club links, meeting details, tournaments, officers, sponsors, core values, and FAQs |
| `pages.js` | Page layouts and copy, plus the route list |
| `education.js` | Education guide list: titles, authors, URLs, and lessons |
| `education/` | Lesson text, one folder per guide and one HTML file per lesson |
| `index.html` | Shared header, navigation placement, and footer |
| `styles.css` | All site styles, including colors, page width, and responsive layout |
| `DESIGN.md` | Approved design rules and photography specifications |
| `photos.js` | Approved photo metadata; actual photo assets in `assets/photos/` |
| `assets/fonts/` | Locally served fonts and SIL Open Font Licenses |
| `assets/brands/` | Club and sponsor logos |
| `assets/favicon.png` | Tab icon, exported from `assets/brands/cpc.webp` |
| `scripts/` | Development server, static build, and checks |
| `vercel.json` | Vercel build settings and security headers |

The routes are `/`, `/education`, `/sponsors`, and `/about`,
plus a beginner quickstart at `/education/quickstart` and one per strategy lesson, such as `/education/nlhe-fundamentals/preflop`. Unknown addresses show the 404 page.
The original guide address redirects to Education, where all six chapter links are listed.
The old `/events` and `/play` addresses redirect to the homepage’s `#events` and `#join` sections.

When an upcoming tournament is announced, set `club.nextTournament` in `content.js`. The consolidated homepage uses that record. Only `title` is needed; missing details show as TBA. Set its
`registrationUrl` to the club’s external registration form. When e-board applications open, set
`club.applications` to the application link. Use full `https://` links. Keep JS, HTML, and CSS
lines around 100 characters where practical.

The header and footer use the full viewport width with side margins. Main content
uses a narrower reading width. Short pages expand to meet the footer, which
stays in normal page flow.

## Education guides

`/education` lists each guide’s chapters directly, with estimated reading times at 200 words/minute.
Each strategy chapter has its own reading page and previous/next links. Pages with three or more topics have a compact in-page index generated from their topic headings. Single-page guides set `standalone: true` and contain one lesson; the reading page uses the guide URL. All pages are built from the
`guides` list in `education.js`; chapters stay out of the top navigation.

To edit a guide, open its folder, such as `education/nlhe-fundamentals/`. Each lesson is one HTML
file; save it and refresh. Use `<h3>` for topics and `<h4>` for subtopics in the stored source.
The single-chapter page renders those as `<h2>` and `<h3>` below its `<h1>` title. Put each `<table>` inside `<div class="table-wrap">` so it can scroll on
phones. In the NLHE guide, a jargon term is bold only where it first appears, and the jargon list
is the last lesson.

Put approved images in `assets/` as SVG, WebP, or PNG files. For club photographs,
follow DESIGN.md, remove location metadata, use descriptive alt text, and obtain
permission from recognizable people. Ron and Bryan have approved initials tiles (RL and BVD) instead of headshots. No analytics, forms, or external embeds are used. The security policy in `vercel.json` blocks
images from other sites, inline styles, and inline scripts.

To add a guide:

1. Add an entry to `guides` with its `title`, `author`, `description`, `url`, and `lessons`. Start the `url` with
   `/education/`.
2. Create the folder that matches the `url`, such as `education/my-guide/` for
   `/education/my-guide`.
3. Add one HTML file per lesson, named after the lesson's `id`. For multi-chapter guides, the `id` is its URL suffix and link anchor.
4. Restart the server and run `npm run check`.

## Build and deploy

```sh
npm run check
```

The check rebuilds `dist/`, validates headings, internal links, assets, and guides, then tests
the local server. For a build alone, run `npm run build`. Vercel serves `dist/`, which
contains a separate HTML file per route and a 404 page. No client-side JavaScript is needed.

Vercel deploys `main` to production and gives other branches a preview link. Run the check and
review the site and obtain leadership approval before merging or pushing to `main`. Review the build in
[Vercel Deployments](https://vercel.com/team-me-ed88/cpc-website/deployments).

## Logo sources

Sponsor artwork comes from [SLOWPLAY](https://www.slowplay.store/),
[Jane Street](https://www.janestreet.com/), [Susquehanna](https://sig.com/),
[Polymarket](https://polymarket.com/brand), and
[Pure Poker](https://pure-poker.webflow.io/). The [Hudson River Trading][hrt]
and [Citadel][citadel] files are copies of company artwork archived by Wikimedia
Commons.

[hrt]: https://commons.wikimedia.org/wiki/File:Hudson_River_Trading_Logo.svg
[citadel]: https://commons.wikimedia.org/wiki/File:Citadel_LLC_Logo.svg

## Historical event archive

Previous event results on the homepage links to four restored Squarespace articles at
`/events/<slug>`. The original titles, bylines, wording, formatting emphasis, photo placements, and captions
have been retained. Three articles retain their original publication dates. The WSOP article's
recorded 2019 publication date was erroneous: it describes Saturday, March 16, at Toni Morrison
Hall (opened 2021), and six original CDN photographs contain March 16, 2024 timestamps.
The recap therefore displays the confirmed event date, March 16, 2024, instead of inventing
an unknown publication date. The other photos corroborate the 2024 Chess x Poker (May 10),
2025 SIG High Roller (April 13), and 2024–25 season chronology. See [Cornell's venue history](https://conferenceservices.cornell.edu/conferences-and-events/venues/toni-morrison-multipurpose-room).
Photos are self-contained under
`assets/recaps/`; personal image metadata is excluded. The original CDN copies and extracted
source data are retained in the ignored local archive directory, not deployed. `recaps.js`
lists metadata and content hashes; `recaps/*.html` contains the article body. The test suite
verifies each original-text fingerprint and every published photo hash. Historical accounts are
not represented as present sponsorships or current tournament terms.

Photo spreads use natural-aspect-ratio editorial rows and single-column mobile layouts;
original images are not cropped or reordered. Original suit and medal characters remain in
the article text with local, accessible matte SVG presentation.
