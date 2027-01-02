# Cornell Poker Club design specification

**Status: approved for local implementation, Jan 1, 2027.** Kyle approved the combined landing page and Round 4 visual direction. CPC leadership approval is still needed before anything goes live.

**In one sentence:** a collegiate printed programme, set in good type on warm paper, with the Friday meeting as its headline fact.

## 1. Principles

1. **Type does the work.** No illustration. The only two symbols are the arrow on links that open a new tab and the triangle on FAQs.
2. **Lines organise.** A heavy rule opens a list and a thin rule divides it. Content does not sit in boxes.
3. **Flat and square.** No gradients, shadows, glows or rounded corners.
4. **Say it once.** Each fact, heading and action has one home.
5. **Photos are welcome, never required.** With no photos, no space is left for them.

Do not bring back playing cards, poker tables, pixel art, casino styling or generic illustration.

## 2. Site structure

| Page | Address | In the navigation |
| --- | --- | --- |
| Home | `/` | Home |
| Education | `/education` | Education |
| Quickstart | `/education/quickstart` | No. The Education tab is highlighted |
| Strategy chapters | `/education/nlhe-fundamentals/{chapter}` | No. The Education tab is highlighted |
| Sponsors | `/sponsors` | Sponsors |
| About | `/about` | About |
| Join CPC | `/#join` | Join CPC, in crimson, at the far right on desktop |
| Not found | 404 | No |

### Home, in order

| Section | Anchor | Holds |
| --- | --- | --- |
| Welcome | | Headline, tagline, what the club is |
| General Body Meetings | `#events` | Day, time, room, and invitation |
| Upcoming events | `#next-tournament` on the tournament | Next tournament |
| Previous event results | | One results table per event |
| Join | `#join` | Discord and Instagram, with announcement details |
| Join E-Board, Learn | | One line each |
| FAQs | `#faq-title` | Two practical questions |

`#events` sits on the meeting notice, so an old Events link shows the meeting first and the next tournament right below it.

### Old addresses

| Old address | Goes to |
| --- | --- |
| `/events`, `/events/` | `/#events` |
| `/play`, `/play/` | `/#join` |
| `/education/nlhe-fundamentals` (with or without slash) | `/education` |

- Use permanent redirects in `vercel.json`. The rules are in `source/vercel-redirects.json`.
- The browser drops anything after `#` in the old link. So `/events#next-tournament` lands on `#events`, where the tournament is also in view, and `/play#faq-title` lands on `#join`, above the FAQs.
- Keep the anchors `events`, `next-tournament`, `join` and `faq-title` for good.

## 3. Colour

| Name | Value | Use |
| --- | --- | --- |
| Crimson | `#8f1826` | Masthead, main buttons, links, meeting time |
| Deep crimson | `#6f101c` | Hover |
| Plum | `#2a1528` | Text, heavy rules, navigation, footer |
| Soft plum | `#654e5c` | Secondary text |
| Plum line | `#5d4459` | Lines between tabs and in the footer |
| Plum hover | `#47283f` | Tab hover |
| Paper | `#fffaf1` | Page |
| Tint | `#f7ead7` | Tinted band, table head, example boxes in the guide |
| Rule | `#d9bfa3` | Thin lines only, never text |

The lowest text contrast is 7.2 to 1. Keep body text at 4.5 to 1 or better.

## 4. Type

- **Besley** (600 to 650): club name, headings (except the smallest ones in the guide), meeting time, FAQ questions, the partnership line.
- **Libre Franklin** (400 to 700): everything else. Body text is 17 px.
- Both are served from the site, with their licences beside them.
- Home's headline fills the page width on one line above 700 px. On phones it wraps.
- Keep the club's own capitals, as in "General Body Meetings". Never set text in all capitals for style.

## 5. Layout

- **Header and footer** run edge to edge, with the same 20 to 36 px margin on both sides.
- **Content** is at most 1184 px wide, on a 12-column grid. On Home, the welcome and meeting share the opening grid. With a lead photo, the welcome text starts at column 8 instead.
- **Tabs** fill the navigation band from top to bottom and meet the masthead with no gap. On desktop the current tab is the colour of the page. At 700 px and below, Home, Education, Sponsors and About share one uninterrupted plum row, with a cream underline marking the current section. Links are at least 47 px tall; joining actions remain in the Home section.
- **Layout changes** at 1000, 700, 450 and 350 px.

## 6. Components

- **Meeting notice:** name, "All skill levels welcome", day and time in large crimson Besley, room and invitation. It appears once on the site.
- **Row:** name, one or two sentences, then a link or status on the right. Used for the tournament and guides.
- **Join:** a compact community and E-Board section directly after the meeting; the Sponsors partnership retains its tinted band.
- **Buttons:** one filled crimson button per section. An outlined button can sit beside it.
- **Announced tournament:** its title replaces "Next tournament" and its description replaces the sentence. Date and location go on the right, with the Register button under them.
- **Open E-Board applications:** the "Apply to the e-board" link replaces "Application dates & link TBA".
- **Results:** event and season on the left, table on the right. More events stack below, newest first, with a thin rule between them.
- **Sponsors:** alphabetical by the name people use: Citadel, HRT, Jane Street, Polymarket, PurePoker, Slowplay, Susquehanna. No borders or boxes. Four then three above 700 px, two across on phones. Never redraw, stretch or crop a logo. Slowplay, PurePoker and Susquehanna are supplied as light files and shown in black, as on the current site.
- **FAQs:** standard `details` elements with a crimson triangle. They need no script.
- **Arrow:** only on links that open a new tab.

## 7. Photography

Every slot is optional. An empty slot adds nothing to the page.

| Slot | Where | Shape | How many |
| --- | --- | --- | --- |
| Lead photo | Home, beside the welcome and the meeting | Landscape. About 6:5 on wide screens, 3:2 on phones | 1 |
| Event photos | Home, between Upcoming events and the results | 3:2 | 1 to 3 |
| E-Board headshots | About | Circle (square crop) | All 11 people: approved headshots or explicit initials; otherwise written list |
| Club collection | About, at the end | 3:2, the first shown large | Best with 3, 6 or 9 |

- Use only photos the club supplied, and only when everyone recognisable has agreed to publication.
- No generated or stock photos. Club-approved profile photographs and official club-post photographs may be used with permission; otherwise use initials or omit the photo.
- Aim for up to 1800 px on the long side for the lead photo and 1200 px elsewhere; do not upscale smaller source images. Save as WebP and remove location data.
- Keep faces near the middle of the lead photo, because wide screens crop its sides.
- On phones the lead photo comes after the meeting notice, so the time stays near the top.
- Write a plain description of what each photo shows. Captions are optional.
- Shoot headshots in one session if possible: same light, background and distance.

## 8. Words

- The club's content files hold the words. Design changes do not change them.
- Each new or changed line needs the club's approval. Kyle retained “Any player, any stake.” as a play on Cornell’s motto, not as a literal offer; confirm public wording with leadership. The unannounced tournament uses one concise TBA line.
- Use "TBA" or "TBD" for anything not announced. Never guess a date, room, prize, attendance or result.
- List a sponsor only while the sponsorship is active.

## 9. Access

- One main heading per page, headings in order, and labeled areas.
- Every link, button and question works by keyboard, with a 3 px outline.
- Buttons are 48 px tall. Links outside running text are at least 24 px tall.
- Text can be doubled in size with no sideways scrolling.
- Motion is limited to smooth scrolling, and is off for people who ask for less.
- Links that open a new tab say so to screen readers.

## 10. Data and privacy

- No JavaScript, cookies, analytics, forms, embeds or outside requests.
- The site collects nothing about members. Joining happens on Discord and Instagram.
- Publish only names the club has approved.

## 11. Education

A printed-style table of contents on Education links directly to six strategy chapters, attributed to Kyle Chun. Each chapter has a focused, narrow reading column, estimated reading time, and plain previous/next links. A separate beginner quickstart teaches rules, betting, hand rankings and notation; the six strategy chapters assume basic rules. Core Concepts is condensed and preserves the examples and underlying ideas. The original guide address redirects to Education. No cards, illustrations, progress gates, or forced sequence.

One Join CPC button stays in the desktop masthead; the actual Discord and Instagram actions remain in the home Join section. No duplicate Join button in the hero, About, or footer.

## 12. Implementation and preview

The real page templates use the club’s content and guide files directly. The
local-only `npm run wireframe` mode shows labeled placeholders using the same
layout, without a yellow banner. The preview retains a noindex marker. `npm run build` never emits placeholders; no
photograph markup is emitted until approved photographs are provided in
`photos.js`. The approved initials tiles (RL and BVD) are not photo placeholders. Keep branding assets and font licenses unchanged.

Check announced tournaments and open E-Board applications, the old routes,
all internal links, accessibility and responsiveness before changing production.
