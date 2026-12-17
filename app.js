import { club, artwork, sponsorsList, coreValues, pageTitles } from './content.js';

const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const external = (href, label, className = 'text-link') => `<a class="${className}" href="${escape(href)}" target="_blank" rel="noopener noreferrer">${label} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>`;
const link = (href, label, className = 'text-link') => `<a class="${className}" href="${href}">${label} <span aria-hidden="true">↗</span></a>`;
const pill = label => `<span class="eyebrow">${label}</span>`;
const sectionHeading = (eyebrow, heading, text = '') => `<div class="section-heading"><div>${pill(eyebrow)}<h2>${heading}</h2></div>${text ? `<p>${text}</p>` : ''}</div>`;
const pending = text => `<span class="pending"><span aria-hidden="true"></span>${text}</span>`;
const asset = path => path;
const cardArt = name => `<img class="card-art" src="${asset('/assets/artwork/' + name + '-card.webp')}" alt="" decoding="async">`;
const art = page => `<div class="hero-art"><img src="${asset(artwork[page])}" alt="" fetchpriority="high"></div>`;
const hero = (page, eyebrow, title, subtitle, actions = '') => `<section class="hero hero-${page}" aria-labelledby="page-title"><div class="hero-copy">${eyebrow ? pill(eyebrow) : ''}<h1 id="page-title">${title}</h1><p class="hero-subtitle">${subtitle}</p>${actions ? `<div class="hero-actions">${actions}</div>` : ''}</div>${art(page)}</section>`;
const meetingDetails = () => `<dl class="meeting-details"><div><dt>When</dt><dd>${club.meeting.day ? escape([club.meeting.day, club.meeting.time].filter(Boolean).join(' · ')) : 'Day & time TBA'}</dd></div><div><dt>Where</dt><dd>${club.meeting.location ? escape(club.meeting.location) : 'Location TBA'}</dd></div><div><dt>Who</dt><dd>All skill levels welcome</dd></div></dl>`;
const cta = (title = 'There’s a seat for you.', text = 'New to poker? Playing for years? Come join the table.') => `<section class="join-banner"><div>${pill('YOUR NEXT HAND STARTS HERE')}<h2>${title}</h2><p>${text}</p></div>${link('/play', 'Join CPC', 'button')}</section>`;

function featuredEvent() {
  const event = club.nextTournament;
  const details = event
    ? `<h2>${escape(event.title)}</h2><p>${escape(event.date)} · ${escape(event.location)}</p>`
    : `<h2>Next club event</h2><p>Details coming soon.</p>`;
  return `<article class="path-card featured">${cardArt('event')}<span class="card-number">UP NEXT</span><div>${details}</div>${link('/events#next-tournament', 'View details')}</article>`;
}

function tournamentCard() {
  const event = club.nextTournament;
  const button = event?.registrationUrl
    ? external(event.registrationUrl, 'Register for the tournament', 'button button-small')
    : pending('Registration not yet announced');
  return `<article class="event-card tournament" id="next-tournament">
    ${pill('TOURNAMENT')}
    <h3>${event ? escape(event.title) : 'Next tournament'}</h3>
    <p>${event?.description ? escape(event.description) : 'Dates, format, and registration will appear here once confirmed.'}</p>
    <div class="event-meta"><span>${escape(event?.date || 'Date TBA')}</span><span>${escape(event?.location || 'Location TBA')}</span></div>
    ${button}
  </article>`;
}

function pastResults() {
  return club.results.map(result => `<article class="editorial-card">
    <h3>${escape(result.title)}</h3><p>${escape(result.season)}</p>
    <div class="results-table-wrap"><table class="results-table">
      <caption class="sr-only">${escape(result.title)} results</caption>
      <thead><tr><th scope="col">Place</th><th scope="col">Player</th><th scope="col">Payout</th></tr></thead>
      <tbody>${result.players.map((name, i) => `<tr><th scope="row">${i + 1}</th><td>${escape(name)}</td><td>${escape(result.payouts?.[i] || 'Unpublished')}</td></tr>`).join('')}</tbody>
    </table></div>
    ${external(result.source, 'Read the event recap')}
  </article>`).join('');
}

function home() {
  return hero('home', '', 'Welcome to Cornell Poker!', 'Good things happen to good players.', link('/play', 'Join CPC', 'button') + link('/events', 'View events', 'button button-outline')) +
  `<section class="path-grid" aria-label="Find your next step">${featuredEvent()}<article class="path-card">${cardArt('play')}<div><h2>Play</h2><p>Find your people.<br>Pull up a chair.</p></div>${link('/play', 'Join the table')}</article><article class="path-card">${cardArt('learn')}<div><h2>Learn</h2><p>A little curiosity.<br>A better next hand.</p></div>${link('/education', 'Explore education')}</article><article class="path-card">${cardArt('compete')}<div><h2>Compete</h2><p>Put your game to the test.<br>See how you stack up.</p></div>${external(club.leaderboard, 'View leaderboard')}</article></section>` +
  `<section class="section community-intro">${pill('MORE THAN THE CARDS')}<h2>A good game.<br>An even better community.</h2><div><p>Weekly poker meetings and semesterly tournaments. A place to learn a new game, think through a tough hand, and meet people across Cornell.</p><p>Bring your curiosity. We’ll make room at the table.</p>${link('/about', 'Get to know CPC')}</div></section>` + cta();
}
function events() {
  return hero('events', 'MAKE YOUR NEXT MOVE', 'Around<br> the table.', 'Meetings, tournaments, and results.', link('#upcoming', 'What’s coming up', 'button')) +
  `<section class="section" id="upcoming">${sectionHeading('SAVE YOUR SEAT', 'Upcoming events', 'From the weekly table to the next tournament.')}<div class="event-grid">${tournamentCard()}<article class="event-card meeting"><div class="card-top">${pill('EVERY WEEK')}<span class="tag">All levels</span></div><h3>Weekly G-body</h3><p>A relaxed weekly meetup to play poker, build your skills, and hang out with fellow members.</p>${meetingDetails()}${external(club.discord, 'Check Discord for updates')}</article></div></section>` +
  `<section class="section results-section">${sectionHeading('AFTER THE FINAL HAND', 'Previous event results', 'Placements and payouts from our past tournaments.')}${pastResults()}</section>` + cta('See you at the next one.', 'Follow the announcements and bring a friend.');
}
const ranks = ['A','K','Q','J','T','9','8','7','6','5','4','3','2'];
const rangeMatrix = () => `<div class="matrix-wrap"><div class="matrix-label"><span>169 STARTING HAND TYPES</span><span>NLHE</span></div><table class="hand-matrix" aria-label="Texas Hold’em starting hand types: pairs run diagonally from aces at the top left to deuces at the bottom right; suited hands are above, offsuit below"><tbody>${ranks.map((r,i) => `<tr>${ranks.map((c,j) => `<td class="${i===j?'pair':i<j?'suited':'offsuit'}" title="${i===j?'Pair of '+r+'s':(i<j?r+c+' suited':c+r+' offsuit')}">${i===j?r+c:i<j?r+c+'s':c+r+'o'}</td>`).join('')}</tr>`).join('')}</tbody></table><div class="matrix-legend"><span><i class="pair"></i>Pairs</span><span><i class="suited"></i>Suited</span><span><i class="offsuit"></i>Offsuit</span></div><p class="caption">A map of hand types, not a recommended opening range.</p></div>`;
const nlhe = `<details open><summary>The basics</summary><div><p>In No-Limit Texas Hold’em, each player receives two private cards. Five community cards arrive in stages: three on the flop, one on the turn, and one on the river.</p><p>Make your best five-card hand using any combination of your private and community cards. Win by showing the best hand at showdown or by being the last player who has not folded.</p></div></details><details><summary>Hand rankings</summary><div><ol class="hand-rankings"><li>Straight flush <span>Five in sequence, all one suit</span></li><li>Four of a kind <span>Four cards of one rank</span></li><li>Full house <span>Three of a kind and a pair</span></li><li>Flush <span>Five cards of one suit</span></li><li>Straight <span>Five consecutive ranks</span></li><li>Three of a kind <span>Three cards of one rank</span></li><li>Two pair <span>Two distinct pairs</span></li><li>One pair <span>Two cards of one rank</span></li><li>High card <span>None of the combinations above</span></li></ol><p>A royal flush is the highest straight flush. An ace can be high or low in a straight: A-K-Q-J-T or 5-4-3-2-A.</p></div></details><details><summary>Position & starting hands</summary><div><p>Acting later gives you more information about the other players’ choices. The button acts last after the flop. Before the flop, the big blind acts last when no further action is needed.</p><p>Use the hand matrix to learn the notation: “s” means suited and “o” means offsuit. A sensible starting range depends on your position, stack sizes, and the action before you.</p></div></details><details><summary>Pot odds</summary><div><p>When facing a bet, compare the amount you must call with the total pot after your call.</p><p><strong>Required equity = call ÷ (pot before your call + call).</strong></p><p>If the pot contains 100 chips after an opponent’s bet and you must call 25, your break-even equity is 25 ÷ 125 = 20%. This simple comparison assumes no more betting and ignores rake.</p></div></details>`;
const plo = `<details open><summary>Four cards. Exactly two.</summary><div><p>In standard four-card Pot-Limit Omaha, you receive four private cards. You must use <strong>exactly two</strong> of them and <strong>exactly three</strong> community cards to make your hand.</p><p>If the board shows four hearts and you hold only one heart, you do not have a flush. You need two hearts in your hand.</p></div></details><details><summary>What does pot-limit mean?</summary><div><p>The largest permitted bet is the size of the pot. When facing a bet, first account for your call; the maximum raise is then the size of the pot after that call.</p><p>For example, with 100 in the pot and a 50 bet to you, calling makes the pot 200. You may raise 200 more, putting in 250 total on this action.</p></div></details><details><summary>Connected hands & draws</summary><div><p>Look at how all four private cards work together. Connected ranks and coordinated suits create more ways to make strong hands.</p><p>Many apparent outs can make an opponent a better hand. Practice identifying the strongest possible hand on the board and checking that you used exactly two private cards.</p></div></details>`;
function education() {
  return hero('education', 'CURIOSITY IS A GOOD STARTING HAND', 'Build your game.', 'Poker concepts, one lesson at a time.', link('#guides', 'Explore the guides', 'button')) +
  `<section class="section education-section" id="guides">${sectionHeading('BUILD YOUR GAME', 'One hand at a time.', 'Start with the rules. Stay for the strategy.')}<div class="study-grid"><div class="guide-panel"><div class="tabs" role="tablist" aria-label="Poker guides"><button id="tab-nlhe" role="tab" aria-controls="panel-nlhe" aria-selected="true" tabindex="0">NLHE Guide</button><button id="tab-plo" role="tab" aria-controls="panel-plo" aria-selected="false" tabindex="-1">PLO Guide</button></div><div id="panel-nlhe" role="tabpanel" aria-labelledby="tab-nlhe">${nlhe}</div><div id="panel-plo" role="tabpanel" aria-labelledby="tab-plo" hidden>${plo}</div></div>${rangeMatrix()}</div></section>` +
  `<section class="section practice-section">${sectionHeading('FROM THEORY TO THE TABLE', 'Practice & resources', 'Small steps. Better decisions.')}<div class="resource-grid"><article class="resource-card"><span class="card-number">01 / TRY A HAND</span><h3>A quick pot-odds check</h3><p>The pot is 100 after your opponent bets. You must call 25. With no more betting, what equity do you need to break even?</p><form id="quiz-form"><fieldset><legend class="sr-only">Choose the required equity</legend><div class="quiz-options"><label><input type="radio" name="equity" value="20" required>20%</label><label><input type="radio" name="equity" value="25">25%</label><label><input type="radio" name="equity" value="33">33%</label></div></fieldset><button class="button button-small" type="submit">Check answer</button><p id="quiz-feedback" class="quiz-feedback" aria-live="polite"></p></form></article><article class="resource-card"><span class="card-number">02 / LEARN TOGETHER</span><h3>Bring a hand to G-body</h3><p>Write down the position, stack sizes, board, and action. Talk through your decision with other members at the next meeting.</p>${link('/events', 'Find a meeting')}</article><article class="resource-card"><span class="card-number">03 / CLUB LIBRARY</span><h3>More to study</h3><p>Club presentations, practice tools, and recommended reading will live here.</p>${pending('Club resource links pending')}</article></div></section>` + cta('Learn it. Then play it.', 'The best place to ask a question is at the table.');
}
function play() {
  return hero('play', 'YOUR SEAT AWAITS', 'Your seat<br> is waiting.', 'Join Cornell Poker Club to play, learn, and be part of a friendly community.', external(club.discord, 'Join our Discord', 'button') + external(club.instagram, 'Follow Instagram', 'button button-outline')) +
  `<section class="section">${sectionHeading('COME AS YOU ARE', 'Find your way to the table.', 'You don’t need experience to get started.')}<div class="join-grid"><article class="join-card"><span class="card-number">01 / SAY HELLO</span><h3>Join the community</h3><p>Catch club announcements, talk through hands, and find the next meetup.</p>${external(club.discord, 'Open Discord')}${external(club.instagram, 'Find us on Instagram')}</article><article class="join-card"><span class="card-number">02 / PULL UP A CHAIR</span><h3>Weekly G-body</h3><p>Come play, learn the rules, or just meet the club.</p>${meetingDetails()}${link('/events', 'See events')}</article><article class="join-card"><span class="card-number">03 / MAKE IT YOURS</span><h3>Join the e-board</h3><p>Help bring our meetings, tournaments, and community to life. Applications for the next semester will be shared here.</p>${club.applications ? external(club.applications, 'Apply to the e-board') : pending('Application dates & link TBA')}</article></div></section>` +
  `<section class="section first-meeting">${pill('FIRST TIME?')}<h2>You bring the curiosity.</h2><div><details><summary>Do I need to know how to play?</summary><p>No. All skill levels are welcome. Start with our Education page, or ask a member to walk you through your first hand.</p></details><details><summary>How do I find the next meeting?</summary><p>Check the Events page and Discord announcements. The weekly schedule and location will be listed once confirmed.</p></details><details><summary>How do I contact the club?</summary><p>Email <a href="mailto:cornellpoker@gmail.com">cornellpoker@gmail.com</a>.</p></details></div></section><section class="closing-line"><span aria-hidden="true">♠</span><h2>Come learn. Come play.<br><em>Win big.</em></h2></section>`;
}
function aboutValues() {
  return `<section class="section" aria-labelledby="values-title">
    <h2 id="values-title">Our core values</h2>
    <ul class="values-grid">
      ${coreValues.map(([title, description]) => `<li class="editorial-card"><h3>${title}</h3><p>${description}</p></li>`).join('')}
    </ul>
    <p class="club-acknowledgment">The Cornell Poker Club acknowledges that poker is a game of skill that involves luck. We do not endorse any form of gambling.</p>
  </section>`;
}

function about() {
  return hero('about', 'THE PEOPLE BEHIND THE POKER', 'More than<br> a game.', 'A community built around the table.', link('/play', 'Find your seat', 'button') + external(club.linkedin, 'Cornell Poker Club on LinkedIn', 'button button-outline')) +
  `<section class="section community-intro">${pill('ONE TABLE. MANY STORIES.')}<h2>A shared love<br>of the game.</h2><div><p>Cornell Poker Club brings students together to learn poker, share ideas, and enjoy the game. From weekly general body meetings to semesterly tournaments, there’s room to grow and a reason to come back.</p><p>All skill levels are welcome. Whether you’re learning what beats a flush or reviewing your latest tournament hand, the conversation starts here.</p></div></section>${aboutValues()}<section class="section history-section">${sectionHeading('HOW WE GOT HERE', 'Our story')}<div class="editorial-card"><p>${club.history ? escape(club.history) : 'Our club history is being put together. Founding details and milestones will be added once verified.'}</p>${external(club.historySource, 'Read the club’s original About page')}</div></section><section class="section">${sectionHeading('MEET THE TEAM', 'Our e-board', 'The people making the meetings, tournaments, and community happen.')}<div class="editorial-card"><ul class="board-grid">${club.board.map(([name, role]) => `<li><strong>${escape(name)}</strong><span>${escape(role)}</span></li>`).join('')}</ul>${external(club.campusGroups, 'See the Cornell CampusGroups roster')}</div></section><section class="section">${sectionHeading('BEYOND THE TABLE', 'Alumni Placements', 'Where members take their curiosity next.')}<div class="editorial-card"><h3>A community that keeps going.</h3><p>Alumni placements and stories will be shared once confirmed and approved for publication.</p>${pending('Alumni details pending')}</div></section>` + cta();
}
function sponsors() {
  return `<section class="section sponsors-page" aria-labelledby="page-title">
    <h1 id="page-title">Sponsors</h1>
    <ul class="sponsor-grid">
      ${sponsorsList.map(({ name, logo, dark }) => `<li class="sponsor-card">
        ${logo ? `<div class="sponsor-logo${dark ? ' sponsor-logo-dark' : ''}">
          <img src="${asset('/assets/brands/' + logo)}" alt="">
        </div>` : ''}
        <span>${name}</span>
      </li>`).join('')}
    </ul>
    <p class="sponsor-inquiry">Interested in partnering with CPC? ${link('mailto:' + club.email, 'Get in touch')}</p>
  </section>`;
}
function notFound() {
  return `<section class="not-found">${pill('404 / OUT OF POSITION')}<h1 id="page-title">This seat is empty.</h1><p>We couldn’t find that page.</p>${link('/', 'Back to home', 'button')}</section>`;
}
const route = location.pathname.replace(/\/$/, '') || '/';
const page = Object.assign(Object.create(null), { '/':'home', '/events':'events', '/education':'education', '/play':'play', '/about':'about', '/sponsors':'sponsors' })[route];
const render = { home, events, education, play, about, sponsors };
document.getElementById('main').innerHTML = page ? render[page]() : notFound();
document.title = pageTitles[page] || 'Page not found | Cornell Poker Club';
document.getElementById('year').textContent = new Date().getFullYear();
document.querySelector(`[data-page="${page}"]`)?.setAttribute('aria-current', 'page');
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
function closeMenu() { menu.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); }
menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
document.addEventListener('click', event => { if (!event.target.closest('.header-inner')) closeMenu(); });
nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
const wideScreen = matchMedia('(min-width: 1001px)');
wideScreen.addEventListener('change', event => { if (event.matches) closeMenu(); });
const tabs = [...document.querySelectorAll('[role="tab"]')];
function selectTab(tab, focus = false) { for (const item of tabs) { const selected = item === tab; item.setAttribute('aria-selected', String(selected)); item.tabIndex = selected ? 0 : -1; document.getElementById(item.getAttribute('aria-controls')).hidden = !selected; } if (focus) tab.focus(); }
for (const tab of tabs) { tab.addEventListener('click', () => selectTab(tab)); tab.addEventListener('keydown', event => { const index = tabs.indexOf(tab); let next; if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length]; if (event.key === 'ArrowLeft') next = tabs[(index + tabs.length - 1) % tabs.length]; if (event.key === 'Home') next = tabs[0]; if (event.key === 'End') next = tabs.at(-1); if (next) { event.preventDefault(); selectTab(next, true); } }); }
document.getElementById('quiz-form')?.addEventListener('submit', event => { event.preventDefault(); const correct = new FormData(event.target).get('equity') === '20'; const feedback = document.getElementById('quiz-feedback'); feedback.textContent = correct ? 'Correct. Your 25-chip call makes the final pot 125. 25 ÷ 125 = 20%.' : 'Try again: include your call in the final pot. You call 25 to play for a total of 125.'; feedback.classList.toggle('correct', correct); });
// Native anchors can target sections rendered by this module after initial navigation.
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
