// Verified public links and confirmed copy. Unknown club data stays null.
export const club = {
  email: 'cornellpoker@gmail.com',
  instagram: 'https://www.instagram.com/cornellpoker/',
  linkedin: 'https://www.linkedin.com/company/cornellpokerclub/',
  discord: 'https://discord.gg/frE8aquvk4',
  leaderboard: 'https://poker-club-tracker.vercel.app/',
  meeting: {
    schedule: 'Fridays @ 4:45–7 PM',
    location: 'Olin Hall 245',
    stakes: '0NL to 500NL',
  },
  applications: null,
  // Add { title, date, location, registrationUrl, description } once registration is announced.
  nextTournament: null,
  results: [{
    title: 'HRT Mystery Bounty',
    season: '2026–27 season',
    players: ['Jeff Lu', 'Almas Chang', 'Jamie Cao'],
    payouts: ['$384', '$244', '$160'],
  }],
  board: [
    ['David Ma', 'President'],
    ['Anson Choy / Will Del Sobral', 'Vice President'],
    ['Chris Tseng', 'Treasurer'],
    ['Charles Huang / Kyle Chun', 'Director of Outreach'],
    ['Jon Li / Ron Lui / Kyle Chun', 'Director of Events'],
    ['Ajay Bagaria / Akshay Joshi / Bryan Da Silva', 'Director of Education'],
    ['Kyle Chun', 'Webmaster']
  ],
  campusGroups: 'https://cornell.campusgroups.com/cpc/home/',
  history: 'Cornell Poker Club was founded in January 2021. ' +
    'The club brings Cornell students together through poker tournaments, workshops, and social events.',
  historySource: 'https://www.cornellpoker.com/home-1-1',
};
export const sponsors = [
  { name: 'SLOWPLAY', logo: 'slowplay.webp', light: true },
  { name: 'Jane Street', logo: 'jane-street.svg' },
  { name: 'Hudson River Trading (HRT)', logo: 'hrt.svg' },
  { name: 'Susquehanna (SIG)', logo: 'susquehanna.svg', light: true },
  { name: 'Citadel', logo: 'citadel.svg' },
  { name: 'Polymarket', logo: 'polymarket.webp' },
  { name: 'Pure Poker', logo: 'pure-poker.svg', light: true },
];

export const coreValues = [
  ['Inclusivity', 'We give all Cornell students an equal opportunity to play and learn poker.'],
  ['Community', 'We bring students together through poker so they can build lasting friendships.'],
  [
    'Friendly Competition',
    'We play in a spirit of friendly competition, where everyone can have fun and improve.',
  ],
];

export const faqs = [
  [
    'Do I need to know how to play?',
    'No. All skill levels are welcome, and members can help you learn the rules at a meeting.',
  ],
  [
    'What are the stakes?',
    'G-Body: 0NL to 500NL. Home games: 50NL to 200NL. Online games: 50NL to 500NL.',
  ],
  [
    'Do you play other poker variants?',
    'Yes! We also play Pot-Limit Omaha (PLO), usually online.',
  ],
  [
    'Where are announcements?',
    'We post announcements on Instagram and Discord and share updates at general body meetings.',
  ],
];
