// Verified public links and confirmed copy. Unknown club data stays null.
export const club = {
  email: 'cornellpoker@gmail.com',
  instagram: 'https://www.instagram.com/cornellpoker/',
  discord: 'https://discord.gg/frE8aquvk4',
  leaderboard: 'https://poker-club-tracker.vercel.app/',
  meeting: { day: null, time: null, location: null },
  applications: null,
  // Add { title, date, location, registrationUrl, description } once registration is announced.
  nextTournament: null,
  results: [{
    title: 'Jane Street Fall Freeroll',
    season: '2024–25 season',
    source: 'https://www.cornellpoker.com/events/season-recap-2024-2025',
    players: ['Benjamin Li', 'Josh De Leeuw', 'James Cenawood'],
  }],
  board: [
    ['David Ma', 'President'],
    ['Anson Choy', 'Vice President'],
    ['Chris Tseng', 'Treasurer'],
    ['Charles Huang', 'Director of Outreach'],
  ],
  campusGroups: 'https://cornell.campusgroups.com/cpc/home/',
  history: 'Cornell Poker Club was founded in January 2021. The club brings Cornell students together through poker tournaments, workshops, and social events.',
  historySource: 'https://www.cornellpoker.com/home-1-1',
};
export const artwork = Object.fromEntries(
  ['home', 'events', 'education', 'play', 'about', 'sponsors'].map(page => [page, '/assets/artwork/' + page + '-hero.webp'])
);

export const pageTitles = {
  home: 'Cornell Poker Club', events: 'Events | Cornell Poker Club',
  education: 'Education | Cornell Poker Club', play: 'Play now | Cornell Poker Club',
  about: 'About Us | Cornell Poker Club', sponsors: 'Sponsors | Cornell Poker Club',
};
