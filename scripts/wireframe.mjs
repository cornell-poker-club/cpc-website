// Labeled drawings that stand in for photographs in the separate wireframe. Never used by the site itself.
const w = (file, alt) => ({ src: `/wireframe/${file}.svg`, width: file === 'portrait' ? 800 : 1200, height: file === 'portrait' ? 1000 : 800, alt });
import { club } from '../content.js';
const people = [...new Set(club.board.flatMap(([names]) => names.split(' / ')))];
export const photos = {
  home: w('home', 'Placeholder: a photograph of members playing poker'),
  events: [w('g-body', 'Placeholder: a photograph from a G-body meeting'), w('tournament', 'Placeholder: a photograph from a tournament')],
  board: Object.fromEntries(people.map((n) => [n, w('portrait', `Placeholder: headshot of ${n}`)])),
  gallery: Array.from({ length: 6 }, () => w('club', 'Placeholder: a club photograph')),
};
const art = (W, H, lines) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#eadcc6"/><path d="M0 0 ${W} ${H}M${W} 0 0 ${H}" stroke="#c9b18f" stroke-width="2"/><rect x="${W * .14}" y="${H / 2 - 34 * lines.length - 20}" width="${W * .72}" height="${68 * lines.length + 40}" fill="#eadcc6"/>${lines.map((l, i) => `<text x="${W / 2}" y="${H / 2 - 34 * lines.length + 48 + i * 68}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="46" fill="#4d3b49">${l}</text>`).join('')}</svg>`;
export const files = {
  home: art(1200, 800, ['Photo placement', 'Members playing poker']), 'g-body': art(1200, 800, ['Photo placement', 'G-body meeting, 3:2']),
  tournament: art(1200, 800, ['Photo placement', 'Tournament, 3:2']), club: art(1200, 800, ['Photo placement', 'Club photo, 3:2']), portrait: art(800, 1000, ['Photo placement', 'Headshot, 4:5']),
};
