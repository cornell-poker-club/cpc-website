# Cornell Poker Club website

Six static pages for the club, plus a link to the CPC leaderboard. Node builds the
site from HTML and JavaScript templates. No packages need to be installed.

## Edit and preview

Use Node.js 22 or newer. Work on the `development` branch.

```sh
npm run dev
```

Open [localhost:4173](http://localhost:4173). Save your edits and refresh the page.
Restart the server after changing `pages.js` or `content.js`. To preview the actual build output instead, run `npm run preview`. Both
commands use port 4173 by default. Set `PORT=3000` before the command to change it.

| File | What to edit |
| --- | --- |
| `content.js` | Club links, meeting details, tournament results, officers, sponsors, and FAQs |
| `pages.js` | Page layouts and copy, plus the route list |
| `index.html` | Shared header, navigation placement, and footer |
| `styles.css` | Site colors, page width, shared header and footer, and responsive styles |
| `app.js` | Mobile menu behavior |
| `assets/brands/` | Club and sponsor logos |
| `scripts/` | Development server, static build, and checks |

Education is a placeholder until the club publishes its guides. When an upcoming
tournament is announced, set `club.nextTournament` in `content.js`. Home and
Events use the same record. Set its `registrationUrl` to the club’s external
registration form. Keep JS, HTML, and CSS lines around 100 characters where practical.

The header and footer use the full viewport width with side margins. Main content
uses a narrower reading width. Short pages expand to meet the footer, which
stays in normal page flow.

## Build and deploy

```sh
npm run check
```

The check rebuilds `dist/` and validates page headings, links, assets, and key
content. For a build alone, run `npm run build`. Vercel serves `dist/`, which
contains a separate HTML file per route. Page content works without JavaScript.

Push to `development` for a Vercel Preview. Review the build in
[Vercel Deployments](https://vercel.com/team-me-ed88/cpc-website/deployments)
or use the [development preview](https://cpc-website-git-development-team-me-ed88.vercel.app/).
Vercel tracks `main` for production.

## Logo sources

Sponsor artwork comes from [SLOWPLAY](https://www.slowplay.store/),
[Jane Street](https://www.janestreet.com/), [Susquehanna](https://sig.com/),
[Polymarket](https://polymarket.com/brand), and
[Pure Poker](https://pure-poker.webflow.io/). The [Hudson River Trading][hrt]
and [Citadel][citadel] files are copies of company artwork archived by Wikimedia
Commons.

[hrt]: https://commons.wikimedia.org/wiki/File:Hudson_River_Trading_Logo.svg
[citadel]: https://commons.wikimedia.org/wiki/File:Citadel_LLC_Logo.svg
