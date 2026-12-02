// Chapter 6 of AP Spanish Literature and Culture: teatro y poesía del siglo XX (Unit 6), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const y = M.mapYear(M.U(s, 'map')), w = [...M.WORKS].reverse().find(x => x.year <= y); return `${Math.round(y)}\n${w ? `${w.who.split(' ').at(-1)}, ${w.year}` : 'the century opens'}`; }
      case 'house': { const p = M.houseU(M.U(s, 'house')); return `${M.MOURNING_YEARS} years of mourning\nAdela: ${p.go > 0.5 ? 'at the door' : 'inside'}`; }
      case 'dog': { const f = M.dogU(M.U(s, 'dog')).fall; return `${M.ACTORS} actors, every part\nthe man: ${f > 0.8 ? 'a dog' : f > 0.3 ? 'becoming a dog' : 'a man'}`; }
      case 'road': { const p = M.roadU(M.U(s, 'road')); return p.led > 0.05 ? '“entre los cinco tricornios”\nto the jail' : p.guards > 0.3 ? 'the elm\n“codo con codo”' : '“va a Sevilla a ver los toros”\nfree'; }
      case 'meter': { const p = M.meterU(M.U(s, 'meter')); return `${Math.min(Math.floor(p.count), 8)} of 8 syllables\nassonance ${M.ASSONANCE}${p.ties > 0.5 ? ' on every even line' : ''}`; }
      case 'city': return 'free verse, anaphora\n“Sucede que …”';
      case 'abuelos': { const p = M.abuelosU(M.U(s, 'abuelos')), k = Math.min(Math.floor(p.climb), M.STEPS.length - 1); return `Guillén ${M.WORKS[2].year}: two grandfathers\nMorejón ${M.WORKS[7].year}: ${M.STEPS[k]}`; }
      case 'mirror': return 'desdoblamiento\n“yo” against “tú”';
      case 'tear': { const p = M.tearU(M.U(s, 'tear')); return p.weigh > 0.3 ? '“Dolor de siglos”\n“Todo su peso”' : '11 · 11 · 11 · 5\none tear'; }
      case 'explain': { const p = M.explainU(M.U(s, 'explain')); return p.theme > 0.5 ? 'clues → period → theme\nLorca, 1928' : `${Math.min(Math.floor(p.go), M.CLUES)} of ${M.CLUES} clues`; }
    }
    return '';
  },
});
