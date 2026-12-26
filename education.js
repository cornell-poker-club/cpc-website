import { readFileSync } from 'node:fs';

// Guides in landing-page order. Each guide's lesson files live in the folder matching its URL.
// Lessons are in page order; each id is the section anchor and the file name.
export const guides = [
  {
    title: "No-Limit Hold'em Fundamentals",
    author: 'kylepunts',
    url: '/education/nlhe-fundamentals',
    lessons: [
      { id: 'fundamentals', title: 'Poker fundamentals' },
      { id: 'preflop', title: 'Preflop play' },
      { id: 'flop', title: 'Playing the flop' },
      { id: 'turn', title: 'Playing the turn' },
      { id: 'river', title: 'Playing the river' },
      { id: 'jargon', title: 'Jargon list' },
    ],
  },
];

// Read on each render so lesson edits appear on refresh in the dev server.
export const lessonBody = (guide, id) =>
  readFileSync(new URL(`.${guide.url}/${id}.html`, import.meta.url), 'utf8');
