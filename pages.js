import { club, sponsors, coreValues, faqs } from './content.js';
import { guides, lessonBody } from './education.js';

export const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

const button = 'button';
const outline = 'button button-outline';

function link(href, label, { className = 'text-link', external = false } = {}) {
  const target = external ? ' target="_blank" rel="noopener noreferrer"' : '';
  return `<a class="${className}" href="${escape(href)}"${target}>
    <span class="link-label">${escape(label)}</span>
    <span aria-hidden="true">↗</span>
    ${external ? '<span class="sr-only"> (opens in a new tab)</span>' : ''}
  </a>`;
}

const external = (href, label, className) =>
  link(href, label, { className, external: true });

function intro(title, description, actions = '') {
  return `<section class="intro">
    <div class="section">
      <h1 id="page-title">${title}</h1>
      <p>${description}</p>
      ${actions ? `<div class="actions">${actions}</div>` : ''}
    </div>
  </section>`;
}

function meetingDetails() {
  const { schedule, location, stakes } = club.meeting;
  return `<dl class="meeting-details">
    <div><dt>When</dt><dd>${escape(schedule)}</dd></div>
    <div><dt>Where</dt><dd>${escape(location)}</dd></div>
    <div><dt>Stakes</dt><dd>${escape(stakes)}</dd></div>
  </dl>`;
}

function home() {
  const event = club.nextTournament;
  const headline = event ? escape(event.title) : 'Upcoming Events';
  const details = event ? `${escape(event.date)} · ${escape(event.location)}` : 'TBD';

  return `${intro(
    'Welcome to Cornell Poker!',
    'Good things happen to good players.',
    link('/play', 'Join CPC', { className: button }) +
      link('/events', 'View events', { className: outline }),
  )}
  <section class="section" aria-label="Find your next step">
    <div class="grid grid-three">
      <article class="card path-card">
        <h2>${headline}</h2>
        <p>${details}</p>
        ${link('/events#next-tournament', 'View details')}
      </article>
      <article class="card path-card">
        <h2>Play</h2>
        <p>Any player, any stake.</p>
        ${link('/play', 'Get in there')}
      </article>
      <article class="card path-card">
        <h2>Learn</h2>
        <p>Good poker rewarded. Let's study together!</p>
        ${link('/education', 'Explore education')}
      </article>
    </div>
  </section>
  <section class="section split-section">
    <h2>Great games.<br>Join our community!</h2>
    <div>
      <p>Weekly general body meetings and several tournaments per semester.
        A place to learn, challenge yourself critically, and meet new people.</p>
      ${link('/about', 'Get to know CPC')}
    </div>
  </section>`;
}

function tournamentCard() {
  const event = club.nextTournament;
  const registration = event?.registrationUrl
    ? external(event.registrationUrl, 'Register for the tournament', button)
    : '<p class="status">Registration not yet announced</p>';

  return `<article class="card" id="next-tournament">
    <p class="eyebrow">Tournament</p>
    <h3>${escape(event?.title || 'Next tournament')}</h3>
    <p>${escape(event?.description || 'Dates, format, and registration information TBD.')}</p>
    <p class="event-meta">${escape(event?.date || 'Date TBA')}
      · ${escape(event?.location || 'Location TBA')}</p>
    ${registration}
  </article>`;
}

function resultsCard({ title, season, players, payouts }) {
  const rows = players.map((name, i) => `<tr>
    <th scope="row">${i + 1}</th>
    <td>${escape(name)}</td>
    <td>${escape(payouts?.[i] ?? '—')}</td>
  </tr>`).join('');

  return `<article class="card">
    <h3>${escape(title)}</h3>
    <p>${escape(season)}</p>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">${escape(title)} results</caption>
        <thead><tr><th scope="col">Place</th><th scope="col">Player</th>
          <th scope="col">Payout</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  </article>`;
}

function events() {
  return `${intro('Our events.', 'Meetings, tournaments, and results.')}
  <section class="section" id="upcoming">
    <h2>Upcoming events</h2>
    <div class="grid grid-two">
      ${tournamentCard()}
      <article class="card">
        <p class="eyebrow">Every week · All levels</p>
        <h3>General Body Meetings</h3>
        <p>Our weekly meetup to play poker, develop skills, and meet fellow members.</p>
        ${meetingDetails()}
        ${external(club.discord, 'Check Discord for updates')}
      </article>
    </div>
  </section>
  <section class="section">
    <h2>Previous event results</h2>
    ${club.results.map(resultsCard).join('')}
  </section>`;
}

function education() {
  const cards = guides.map(({ title, author, url }) => `<article class="card path-card">
    <h2>${escape(title)}</h2>
    <p>by ${escape(author)}</p>
    ${link(url, 'Read the guide')}
  </article>`).join('');

  return `${intro('Education.', 'Various strategy guides authored by experienced players.')}
  <section class="section" aria-label="Strategy guides">
    <div class="grid grid-three">${cards}</div>
  </section>`;
}

function guidePage(guide) {
  const contents = guide.lessons.map(({ id, title }) =>
    `<li><a href="#${id}">${escape(title)}</a></li>`).join('');
  const sections = guide.lessons.map(({ id, title }) => `<section class="section lesson" id="${id}">
    <h2>${escape(title)}</h2>
    ${lessonBody(guide, id)}
  </section>`).join('');

  return `${intro(
    escape(guide.title),
    `by ${escape(guide.author)}`,
    link('/education', 'Back to Education', { className: outline }),
  )}
  <nav class="section lesson-contents" aria-labelledby="contents-title">
    <h2 id="contents-title">Contents</h2>
    <ol>${contents}</ol>
  </nav>
  ${sections}`;
}

function play() {
  const applications = club.applications
    ? external(club.applications, 'Apply to the e-board')
    : '<p class="status">Application dates &amp; link TBA</p>';

  const questions = faqs.map(([question, answer]) => `<details>
    <summary>${escape(question)}</summary>
    <p>${escape(answer)}</p>
  </details>`).join('');

  return `${intro(
    'Come play with us!',
    'Join Cornell Poker Club to play, learn, and meet our friendly community.',
    external(club.discord, 'Join our Discord', button) +
      external(club.instagram, 'Follow Instagram', outline),
  )}
  <section class="section">
    <div class="grid grid-three">
      <article class="card">
        <h2>Join the community</h2>
        <p>Catch club announcements, talk about hands, and find the next home game.</p>
        <div class="stack">
          ${external(club.discord, 'Open Discord')}
          ${external(club.instagram, 'Find us on Instagram')}
        </div>
      </article>
      <article class="card">
        <h2>Weekly G-body</h2>
        <p>Come play, learn the rules, or just meet the club.</p>
        ${meetingDetails()}
        ${link('/events', 'See events')}
      </article>
      <article class="card">
        <h2>Join E-Board</h2>
        <p>Help bring our meetings, tournaments, and community to life.
          Applications for 2027–2028 will be shared here.</p>
        ${applications}
      </article>
    </div>
  </section>
  <section class="section" aria-labelledby="faq-title">
    <h2 id="faq-title">FAQs</h2>
    ${questions}
    <details>
      <summary>How do I contact the club?</summary>
      <p>Email <a href="mailto:${escape(club.email)}">${escape(club.email)}</a>.</p>
    </details>
  </section>`;
}

function about() {
  const values = coreValues.map(([title, body]) =>
    `<li class="card"><h3>${escape(title)}</h3><p>${escape(body)}</p></li>`).join('');
  const board = club.board.map(([name, role]) =>
    `<li><strong>${escape(name)}</strong><span>${escape(role)}</span></li>`).join('');

  return `${intro(
    'About us.',
    'A little more about our community.',
    link('/play', 'Join CPC', { className: button }) +
      external(club.linkedin, 'LinkedIn', outline),
  )}
  <section class="section">
    <h2>Our Core Values</h2>
    <ul class="grid grid-three plain-list">${values}</ul>
    <p class="acknowledgment">The Cornell Poker Club acknowledges that poker is a game of
      skill that involves luck. We do not endorse any form of gambling.</p>
  </section>
  <section class="section">
    <h2>Our E-Board</h2>
    <ul class="grid grid-four board-list plain-list">${board}</ul>
  </section>`;
}

function sponsorPage() {
  const logos = sponsors.map(({ name, logo, light }) => `<li class="sponsor">
    <img ${light ? 'class="sponsor-logo-light"' : ''}
      src="/assets/brands/${escape(logo)}" alt="${escape(name)}">
  </li>`).join('');

  return `<section class="section simple-page sponsors-page">
    <h1 id="page-title">Sponsors</h1>
    <p>Thank you to the organizations that support Cornell Poker Club.</p>
    <ul class="sponsor-wall plain-list">${logos}</ul>
    <p class="sponsor-inquiry">Interested in partnering with CPC?
      ${link('mailto:' + club.email, 'Contact Us')}
    </p>
  </section>`;
}

// Pages with a label appear in the top navigation. Guides highlight their parent there instead.
export const pages = {
  '/': { title: 'Cornell Poker Club', label: 'Home', render: home },
  '/events': { title: 'Events', label: 'Events', render: events },
  '/education': { title: 'Education', label: 'Education', render: education },
  '/sponsors': { title: 'Sponsors', label: 'Sponsors', render: sponsorPage },
  '/about': { title: 'About us', label: 'About', render: about },
  '/play': { title: 'Join CPC', label: 'Join CPC', render: play },
  ...Object.fromEntries(guides.map((guide) => [guide.url, {
    title: guide.title,
    parent: '/education',
    render: () => guidePage(guide),
  }])),
};

const notFound = {
  title: 'Page not found',
  render: () => `<section class="section simple-page">
    <h1 id="page-title">This seat is empty.</h1>
    <p>We couldn’t find that page.</p>
    <p>${link('/', 'Back to home', { className: button })}</p>
  </section>`,
};

function navigation(route) {
  const parent = Object.hasOwn(pages, route) ? pages[route].parent : null;
  const labeled = Object.entries(pages).filter(([, { label }]) => label);
  const entries = labeled.map(([href, { label }]) => {
    const state = href === route ? 'page' : href === parent && 'true';
    const current = state ? ` aria-current="${state}"` : '';
    const action = href === '/play' ? ' class="button button-small"' : '';
    return `<a href="${href}"${current}${action}>${label}</a>`;
  });

  return entries.join('\n        ');
}

export function renderPage(shell, route) {
  const page = Object.hasOwn(pages, route) ? pages[route] : notFound;
  const title = route === '/' ? page.title : `${page.title} | Cornell Poker Club`;
  const values = {
    title: escape(title),
    navigation: navigation(route),
    main: page.render(),
    year: new Date().getFullYear(),
    email: escape(club.email),
    instagram: escape(club.instagram),
  };

  return shell.replace(/\{\{(\w+)\}\}/g, (_, key) => values[key]);
}
