import { club, sponsors, coreValues, faqs } from './content.js';
import { guides, lessonBody } from './education.js';
import { photos as approvedPhotos } from './photos.js';
import { recaps, recapBody } from './recaps.js';

export const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

// Mark only links that actually open a new tab.
const externalIcon = '<svg class="out" viewBox="0 0 10 10" width="10" height="10" aria-hidden="true"><path d="M2.5 1h6.5v6.5M9 1 1 9" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><span class="sr-only"> (opens in a new tab)</span>';
function link(href, label, cls = 'link') {
  const external = /^https?:\/\//.test(href);
  return `<a class="${cls}" href="${escape(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${escape(label)}${external ? externalIcon : ''}</a>`;
}

function heading(title, description, extra = '') {
  return `<div class="wrap page-head"><h1>${escape(title)}</h1><p class="standfirst">${escape(description)}</p>${extra}</div>`;
}

function photoImage(photo, cls = 'photo', eager = false) {
  const focus = ['top', 'bottom'].includes(photo.focus) ? ` at-${photo.focus}` : '';
  return `<img class="${cls}${focus}" src="${escape(photo.src)}" width="${escape(photo.width)}" height="${escape(photo.height)}" alt="${escape(photo.alt)}"${eager ? '' : ' loading="lazy"'}>`;
}
function figure(photo, cls = '') {
  return `<figure${cls ? ` class="${cls}"` : ''}>${photoImage(photo, 'photo', cls === 'lead-photo')}${photo.caption ? `<figcaption>${escape(photo.caption)}</figcaption>` : ''}</figure>`;
}
function gallery(list, label, cls = '') {
  return list.length ? `<section class="wrap photos n${list.length}${cls}" aria-label="${label}">${list.map(p => figure(p)).join('')}</section>` : '';
}

function archiveDate(recap) {
  return new Intl.DateTimeFormat('en-US', {month:'long', day:'numeric', year:'numeric', timeZone:'UTC'})
    .format(new Date(recap.date + 'T12:00:00Z'));
}
function recapList() {
  return `<section class="recap-index" aria-label="Archived event recaps">
    <h3>From the archive</h3>
    <ul>${recaps.map(recap => `<li><div><h4>${link('/events/' + recap.slug, recap.title)}</h4>
    <p class="byline"><time datetime="${recap.date}">${archiveDate(recap)}</time> · ${escape(recap.author)}</p></div></li>`).join('')}</ul>
  </section>`;
}
function recapPage(recap) {
  return `<article class="wrap chapter recap">
    <header class="chapter-head">
      <p>${link('/#res', 'Back to previous event results')}</p>
      <h1>${escape(recap.title)}</h1>
      <p class="byline"><time datetime="${recap.date}">${archiveDate(recap)}</time> · Written by ${escape(recap.author)}</p>
      <p class="note">From the Cornell Poker Club archive. Original article, author credit and photographs preserved.</p>
      ${recap.slug === 'cornell-wsop-2024' ? '<p class="note">The original archive lists this publication date; the article describes the 2024 event.</p>' : ''}
    </header>
    <div class="recap-body">${recapBody(recap)}</div>
    <p class="recap-return">${link('/#res', 'Back to previous event results')}</p>
  </article>`;
}

function tournament() {
  const event = club.nextTournament;
  if (!event) return `<div class="next" id="next-tournament"><h3>Next tournament</h3><p class="pending">Tournament details TBA.</p></div>`;
  const meta = `${escape(event.date || 'Date TBA')} · <span class="keep">${escape(event.location || 'Location TBA')}</span>`;
  return `<div class="next" id="next-tournament">
    <h3>${escape(event.title)}</h3><p>${escape(event.description || 'Format and registration information TBD.')}</p>
    <div><p class="tba">${meta}</p>${event.registrationUrl ? `<p class="registration">${link(event.registrationUrl, 'Register for the tournament', 'button')}</p>` : '<p class="note">Registration not yet announced</p>'}</div>
  </div>`;
}

function result({ title, season, players }) {
  const rows = players.map((name, i) => `<tr><th scope="row">${i + 1}</th><td>${escape(name)}</td></tr>`).join('');
  return `<div class="result"><div><h3>${escape(title)}</h3><p>${escape(season)}</p></div>
    <table><caption class="sr-only">${escape(title)} results</caption><thead><tr><th scope="col">Place</th><th scope="col">Player</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

function home(photos) {
  const { schedule, location } = club.meeting;
  const when = escape(schedule).replace(' @ ', '</span> <span>@ ');
  const applications = club.applications
    ? `<p>${link(club.applications, 'Apply to the 2027–2028 e-board')}</p>`
    : '<p class="note">Application dates &amp; link TBA (2027–2028)</p>';
  const questions = faqs.map(([q, a]) => `<details><summary>${escape(q)}</summary><p>${escape(a)}</p></details>`).join('');
  return `<div class="wrap opening${photos.home ? ' with-photo' : ''}">
    <h1>Welcome to Cornell Poker!</h1>
    <div class="invite"><p class="standfirst">Good things happen to good players.</p>
      <p>A place to learn, challenge yourself critically, and meet new people. We host several tournaments per semester.</p>
    </div>
    <section class="notice" id="events" aria-labelledby="gb"><h2 id="gb">General Body Meetings</h2><p class="note">All skill levels welcome</p>
      <p class="when"><span>${when}</span></p><p class="place">${escape(location)}</p>
      <p>Come play, learn the rules, or just meet the club.</p></section>
    ${photos.home ? figure(photos.home, 'lead-photo') : ''}
  </div>
  <section class="wrap community" id="join" aria-labelledby="jn"><h2 id="jn" class="ruled">Join our community!</h2>
    <div class="community-grid"><div><p>Any player, any stake.</p><p>Catch club announcements, talk about hands, and find the next home game.</p>
    <p class="actions">${link(club.discord, 'Join our Discord', 'button')} ${link(club.instagram, 'Follow Instagram', 'button quiet')}</p></div>
    <div><h3>Join E-Board</h3><p>Help bring our meetings, tournaments, and community to life.</p>${applications}</div></div></section>
  <section class="wrap" aria-labelledby="up"><h2 id="up" class="ruled">Upcoming events</h2>${tournament()}</section>
  ${gallery(photos.events, 'Event photographs')}
  <section class="wrap" aria-labelledby="res"><h2 id="res" class="ruled">Previous event results</h2>${club.results.map(result).join('')}${recapList()}</section>
  <section class="wrap" aria-labelledby="faq-title"><h2 id="faq-title" class="ruled">FAQs</h2><div class="faqs">
    ${questions}
  </div></section>`;
}

const lessonUrl = (guide, lesson) => guide.standalone ? guide.url : `${guide.url}/${lesson.id}`;
const readMinutes = body => Math.max(1, Math.ceil(body.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length / 200));

function education() {
  return `${heading('Education', 'Various strategy guides authored by experienced players.')}
  ${guides.map(guide => guide.standalone ? `<section class="wrap guide-index quickstart" aria-label="Beginner guide">
    <h2>${link(guide.url, guide.title)}</h2>
    <p class="byline">by ${escape(guide.author)} · ${readMinutes(lessonBody(guide, guide.lessons[0].id))} min read</p>
    <p class="guide-intro">${escape(guide.description)}</p>
  </section>` : `<section class="wrap guide-index" aria-labelledby="guide-${escape(guide.lessons[0].id)}">
    <h2 id="guide-${escape(guide.lessons[0].id)}">${escape(guide.title)}</h2>
    <p class="byline">by ${escape(guide.author)}</p><p class="guide-intro">${escape(guide.description)}</p>
    <ol class="chapter-list">${guide.lessons.map((lesson, i) => `<li id="${escape(lesson.id)}">
      <span class="chapter-number" aria-hidden="true">${String(i+1).padStart(2,'0')}</span>
      <a href="${escape(lessonUrl(guide, lesson))}">${escape(lesson.title)}</a>
      <span class="chapter-time">${readMinutes(lessonBody(guide, lesson.id))} min read</span></li>`).join('')}</ol>
  </section>`).join('')}`;
}
function lessonPage(guide, lesson, position) {
  const sections = [];
  const body = lessonBody(guide, lesson.id).replace(/<(\/?)[hH]([34])>/g, (_, slash, level) => `<${slash}h${Number(level)-1}>`).replace(/<h2>([^<]+)<\/h2>/g, (_, title) => {
    const id = `topic-${sections.length + 1}`;
    sections.push({id, title});
    return `<h2 id="${id}">${title}</h2>`;
  });
  const index = sections.length >= 3 ? `<nav class="lesson-index" aria-label="On this page"><p>On this page</p><ul>${sections.map(({id,title}) => `<li><a href="#${id}">${title}</a></li>`).join('')}</ul></nav>` : '';
  const adjacent = (offset, label) => {
    const other = guide.lessons[position + offset];
    return other ? `<p><span class="byline">${label}</span><br>${link(lessonUrl(guide, other), other.title)}</p>` : '';
  };
  return `<article class="wrap chapter">
    <header class="chapter-head"><p>${link('/education', guide.standalone ? 'Back to Education' : 'All chapters')}</p>
      ${guide.standalone ? '' : `<p class="byline">${escape(guide.title)} · ${position+1} of ${guide.lessons.length}</p>`}
      <h1>${escape(lesson.title)}</h1>
      <p class="byline">by ${escape(guide.author)} · ${readMinutes(lessonBody(guide, lesson.id))} min read</p></header>
    ${index}<div class="lesson" id="${escape(lesson.id)}">${body}</div>
    ${guide.standalone ? '' : `<nav class="chapter-nav" aria-label="Other chapters">${adjacent(-1,'Previous')}${adjacent(1,'Next')}${position === guide.lessons.length-1 ? `<p>${link('/education','All chapters')}</p>` : ''}</nav>`}
  </article>`;
}

function about(photos, {photoPreview = false} = {}) {
  const members = new Map();
  for (const [names, role] of club.board)
    for (const name of names.split(' / ')) members.set(name, [...(members.get(name) || []), role]);
  const approvedInitials = { 'Ron Lui': 'RL', 'Bryan Da Silva': 'BVD' };
  const complete = members.size > 0 && [...members.keys()].every(name =>
    photos.board[name] || Object.hasOwn(approvedInitials, name));
  const partial = photoPreview && photos.previewPartialBoard === true;
  const portrait = name => photos.board[name] ? photoImage(photos.board[name], 'photo portrait')
    : `<div class="portrait portrait-initials" aria-hidden="true">${escape(approvedInitials[name] ?? name.split(/\s+/).map(part => part[0]).join(''))}</div>`;
  const roster = complete || partial
    ? `<ul class="yearbook">${[...members].map(([name, roles]) => `<li>${portrait(name)}<h3>${escape(name)}</h3>${roles.map(role => `<p>${escape(role)}</p>`).join('')}</li>`).join('')}</ul>`
    : `<dl class="roster">${club.board.map(([names, role]) => `<div><dt>${escape(role)}</dt><dd>${escape(names)}</dd></div>`).join('')}</dl>`;
  return `${heading('About us', 'A little more about our community.', `<p class="actions">${link(club.linkedin,'LinkedIn','button quiet')}</p>`)}
    <section class="wrap"><h2 class="ruled">Our Core Values</h2>
      <ul class="values">${coreValues.map(([title, body]) => `<li><h3>${escape(title)}</h3><p>${escape(body)}</p></li>`).join('')}</ul>
      <p class="ack">The Cornell Poker Club acknowledges that poker is a game of skill that involves luck. We do not endorse any form of gambling.</p>
    </section>
    <section class="wrap"><h2 class="ruled">Our E-Board</h2>${roster}</section>
    ${gallery(photos.gallery,'Club photographs',' collection')}`;
}
function sponsorPage() {
  const logos = sponsors.map(({name,logo,light}) => `<li class="sponsor"><img${light ? ' class="logo-dark"' : ''} src="/assets/brands/${escape(logo)}" alt="${escape(name)}" loading="lazy"></li>`).join('');
  return `${heading('Sponsors','Thank you to the organizations that support Cornell Poker Club.')}
    <section class="wrap" aria-label="Sponsor logos"><ul class="sponsor-wall">${logos}</ul></section>
    <section class="band last" aria-label="Partnerships"><div class="wrap"><p class="partner">Interested in partnering with CPC? ${link('mailto:' + club.email,'Contact Us')}</p></div></section>`;
}

export const pages = {
  '/': { title: 'Cornell Poker Club', label: 'Home', render: home },
  '/education': { title: 'Education', label: 'Education', render: education },
  '/sponsors': { title: 'Sponsors', label: 'Sponsors', render: sponsorPage },
  '/about': { title: 'About', label: 'About', render: about },
  ...Object.fromEntries(recaps.map(recap => ['/events/' + recap.slug, { title: recap.title, parent: '/', render: () => recapPage(recap) }])),
  ...Object.fromEntries(guides.flatMap(guide => guide.lessons.map((lesson, position) => [lessonUrl(guide, lesson), {
    title: lesson.title, parent: '/education', render: () => lessonPage(guide, lesson, position),
  }]))),
};
const notFound = {
  title: 'Page not found',
  render: () => `<div class="wrap page-head lost"><h1>This seat is empty.</h1><p class="standfirst">We couldn’t find that page.</p><p>${link('/','Back to home','button')}</p></div>`,
};
function navigation(route) {
  const parent = pages[route]?.parent;
  const entries = Object.entries(pages).filter(([,page]) => page.label).map(([href,page]) => {
    const current = href === route ? ' aria-current="page"' : href === parent ? ' aria-current="true"' : '';
    return `<a href="${href}"${current}>${page.label}</a>`;
  });
  return [...entries,'<a href="/#join" class="nav-join">Join CPC</a>'].join('\n      ');
}

export function renderPage(shell, route, {photos = approvedPhotos, wireframe = false, photoPreview = false} = {}) {
  const page = Object.hasOwn(pages, route) ? pages[route] : notFound;
  const values = {
    title: escape(route === '/' ? page.title : page.title + ' | Cornell Poker Club'),
    navigation: navigation(route), main: page.render(photos, {photoPreview}),
    year: new Date().getFullYear(), email: escape(club.email), instagram: escape(club.instagram),
    externalIcon, robots: wireframe || photoPreview ? '<meta name="robots" content="noindex">' : '',
  };
  return shell.replace(/\{\{(\w+)\}\}/g, (_, key) => values[key]);
}
