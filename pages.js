import { club, sponsors, coreValues, faqs } from './content.js';

const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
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
  <section class="section home-paths" aria-label="Find your next step">
    <div class="grid grid-four">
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
      <article class="card path-card">
        <h2>Compete</h2>
        <p>Wonder who's sharking? Check this leaderboard.</p>
        ${external(club.leaderboard, 'View leaderboard')}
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
  return `${intro(
    'Our events.',
    'Meetings, tournaments, and results.',
    link('#upcoming', 'What’s coming up', { className: button }),
  )}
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
  return `<section class="section simple-page">
    <h1 id="page-title">Education</h1>
    <p>Guides coming soon.</p>
  </section>`;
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
    'More than a game.',
    'A community built around the table.',
    link('/play', 'Find your seat', { className: button }) +
      external(club.linkedin, 'Cornell Poker Club on LinkedIn', outline),
  )}
  <section class="section split-section">
    <h2>A shared love of the game.</h2>
    <div>
      <p>Cornell Poker Club brings students together to learn poker, share ideas,
        and enjoy the game. From weekly general body meetings to semesterly
        tournaments, there’s room to grow and a reason to come back.</p>
      <p>All skill levels are welcome. Whether you’re learning what beats a flush
        or reviewing your latest tournament hand, the conversation starts here.</p>
    </div>
  </section>
  <section class="section">
    <h2>Our core values</h2>
    <ul class="grid grid-three plain-list">${values}</ul>
    <p class="acknowledgment">The Cornell Poker Club acknowledges that poker is a game of
      skill that involves luck. We do not endorse any form of gambling.</p>
  </section>
  <section class="section">
    <h2>Our story</h2>
    <p>${escape(club.history)}</p>
    ${external(club.historySource, 'Read the club’s original About page')}
  </section>
  <section class="section">
    <h2>Our e-board</h2>
    <ul class="grid grid-four board-list plain-list">${board}</ul>
    ${external(club.campusGroups, 'See the Cornell CampusGroups roster')}
  </section>
  <section class="section">
    <h2>Alumni Placements</h2>
    <p class="status">Alumni details coming soon.</p>
  </section>`;
}

function sponsorPage() {
  const logos = sponsors.map(({ name, logo, light }) => `<li class="sponsor">
    <img class="${light ? 'sponsor-logo-light' : 'sponsor-logo'}"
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

export const pages = {
  '/': { title: 'Cornell Poker Club', label: 'Home', render: home },
  '/events': { title: 'Events', label: 'Events', render: events },
  '/education': { title: 'Education', label: 'Education', render: education },
  '/sponsors': { title: 'Sponsors', label: 'Sponsors', render: sponsorPage },
  '/about': { title: 'About Us', label: 'About', render: about },
  '/play': { title: 'Join CPC', label: 'Join CPC', render: play },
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
  const entries = Object.entries(pages).map(([href, { label }]) => {
    const current = href === route ? ' aria-current="page"' : '';
    const action = href === '/play' ? ' class="button button-small"' : '';
    return `<a href="${href}"${current}${action}>${label}</a>`;
  });

  entries.splice(-1, 0, external(club.leaderboard, 'Leaderboard', 'nav-external'));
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
