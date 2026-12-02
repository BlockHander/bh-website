// A required work as a plate in the page's text: its picture (our own drawing of it, art-history/works/<n>.webp) above
// the CED's caption. A work with no picture yet shows a paper placeholder of the same size, so nothing shifts when the
// picture comes. Our own drawings are made from the prompts in media/art-history/PROMPTS.md; until then a work may show a
// public-domain or openly licensed photo of itself.
// The pictures in works/ are listed with their source and licence in works/credits.js (a missing file would 404 and fail
// the page check, so only listed works show one); a credit line goes under each, as the licences require.
import { work } from './works.js';
import { CREDITS } from './works/credits.js';

export const HAVE = new Set(Object.keys(CREDITS).map(Number));
const AR = { architecture: '4 / 3', site: '4 / 3', painting: '4 / 3', manuscript: '3 / 4', sculpture: '3 / 4', object: '1 / 1', print: '4 / 3', photo: '4 / 3', textile: '4 / 3', installation: '4 / 3' };

// the CED caption: number, title, then whichever of artist, place, culture, date and medium it gives
export const caption = n => { const w = work(n); return `<b>${n}.</b> <i>${w.title}</i>. ${[w.artist, w.place, w.culture, w.date, w.medium].filter(Boolean).join('. ')}.`; };
// the short form, for lists and plates: 'Stonehenge (c. 2500–1600 BCE)'
export const short = n => { const w = work(n); return `<i>${w.title}</i>${w.artist ? `, ${w.artist}` : ''} (${w.date})`; };

// one work's plate; ar overrides the picture's shape ('16 / 9')
export function plate(n, { ar } = {}) {
  const w = work(n), shape = `aspect-ratio: ${ar || AR[w.kind] || '4 / 3'}`;
  const pic = HAVE.has(n) ? `<img src="../works/${n}.webp" alt="${w.title}" loading="lazy" style="${shape}">` : `<span class="ph" style="${shape}"><span>क्रमांक ${n}</span></span>`;
  const c = CREDITS[n], credit = c ? `<small class="credit">${c.credit}</small>` : '';
  return `<figure class="work">${pic}<figcaption>${caption(n)}${credit}</figcaption></figure>`;
}
// two or three works side by side, for comparisons
export const plates = (...ns) => `<div class="works">${ns.map(n => plate(n)).join('')}</div>`;
