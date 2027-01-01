import { readFileSync } from 'node:fs';

// Guides in landing-page order. Each guide's lesson files live in the folder matching its URL.
// Lessons are in page order; each id is the section anchor and the file name.
export const guides = [
  {
    title: 'How to play No-Limit Hold’em',
    author: 'Kyle Chun',
    url: '/education/quickstart',
    description: 'New to poker? Start with the rules, betting rounds, and hand rankings.',
    standalone: true,
    lessons: [{ id: 'rules', title: 'How to play No-Limit Hold’em' }],
  },
  {
    title: "No-Limit Hold’em Strategy",
    author: 'Kyle Chun',
    url: '/education/nlhe-fundamentals',
    description: 'For players who know the rules and want to develop a more structured approach to the game.',
    lessons: [
      { id: 'fundamentals', title: 'Core concepts' },
      { id: 'preflop', title: 'Preflop play' },
      { id: 'flop', title: 'Playing the flop' },
      { id: 'turn', title: 'Playing the turn' },
      { id: 'river', title: 'Playing the river' },
      { id: 'jargon', title: 'Glossary' },
    ],
  },
];

// Read on each render so lesson edits appear on refresh in the dev server.
export const lessonBody = (guide, id) =>
  readFileSync(new URL(`.${guide.url}/${id}.html`, import.meta.url), 'utf8');
