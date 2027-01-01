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

| File | What to edit |
| --- | --- |
| `content.js` | Club links, meeting details, tournaments, officers, sponsors, core values, and FAQs |
| `pages.js` | Page layouts and copy, plus the route list |
| `education.js` | Education guide list: titles, authors, URLs, and lessons |
| `education/` | Lesson text, one folder per guide and one HTML file per lesson |
| `index.html` | Shared header, navigation placement, and footer |
| `styles.css` | All site styles, including colors, page width, and responsive layout |
| `DESIGN.md` | Approved design rules and photography specifications |
| `photos.js` | Optional approved photo metadata (empty until permission is confirmed) |
| `assets/fonts/` | Locally served fonts and SIL Open Font Licenses |
| `assets/brands/` | Club and sponsor logos |
| `assets/favicon.png` | Tab icon, exported from `assets/brands/cpc.webp` |
| `scripts/` | Development server, static build, and checks |
| `vercel.json` | Vercel build settings and security headers |

The routes are `/`, `/education`, `/sponsors`, and `/about`,
plus one per guide, such as `/education/nlhe-fundamentals`. Unknown addresses show the 404 page.
The old `/events` and `/play` addresses redirect to the homepage’s `#events` and `#join` sections.

When an upcoming tournament is announced, set `club.nextTournament` in `content.js`. The consolidated homepage uses that record. Only `title` is needed; missing details show as TBA. Set its
`registrationUrl` to the club’s external registration form. When e-board applications open, set
`club.applications` to the application link. Use full `https://` links. Keep JS, HTML, and CSS
lines around 100 characters where practical.

The header and footer use the full viewport width with side margins. Main content
uses a narrower reading width. Short pages expand to meet the footer, which
stays in normal page flow.

## Education guides

`/education` shows one row per guide, and each guide has its own page. Both are built from the
`guides` list in `education.js`. Guide pages stay out of the top navigation.

To edit a guide, open its folder, such as `education/nlhe-fundamentals/`. Each lesson is one HTML
file; save it and refresh. Use `<h3>` for topics and `<h4>` for subtopics. The page adds each
lesson title as an `<h2>`. Put each `<table>` inside `<div class="table-wrap">` so it can scroll on
phones. In the NLHE guide, a jargon term is bold only where it first appears, and the jargon list
is the last lesson.

Put approved images in `assets/` as SVG, WebP, or PNG files. For club photographs,
follow DESIGN.md, remove location metadata, use descriptive alt text, and obtain
permission from recognizable people. No analytics, forms, or external embeds are used. The security policy in `vercel.json` blocks
images from other sites, inline styles, and inline scripts.

To add a guide:

1. Add an entry to `guides` with its `title`, `author`, `url`, and `lessons`. Start the `url` with
   `/education/`.
2. Create the folder that matches the `url`, such as `education/my-guide/` for
   `/education/my-guide`.
3. Add one HTML file per lesson, named after the lesson's `id`. The `id` is also its link anchor.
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
