// Chapter 4: narration, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: ['fp', 'lim', 'third', 'reader'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'cones': { const L = page.look, u = M.U(s, 'cones'), w = M.modeW(u, L.third ? M.CYCLE_3RD : M.CYCLE_ALL), k = L.fp ? 'fp' : L.lim ? 'lim' : Object.keys(w).reduce((a, b) => w[b] > w[a] ? b : a), m = M.MODES.find(x => x.key === k);
        return `${m.name}: ${m.who}\nsees ${m.sees}; knows ${m.knows}`; }
      case 'voice': return 'Poe writes the page; the narrator speaks it\nto a “you” who thinks him mad';
      case 'speaker': { const a = M.manAt(M.U(s, 'speaker')); return `line ${a.i + 1}: ${M.HARDY_MAN.lines[a.i]}\n${M.MAN_BEATS[a.i]} beat${M.MAN_BEATS[a.i] > 1 ? 's' : ''} (${M.MAN_BEATS[a.i] - 1} dash${M.MAN_BEATS[a.i] === 2 ? '' : 'es'})`; }
      case 'distance': return page.look.reader ? 'Jane, ten years married, turns to the reader' : `distance: ${M.distName(M.distU(M.U(s, 'distance')))}\ndetails shown: ${Math.round(M.DETAILS * (1 - 0.85 * M.distU(M.U(s, 'distance'))))} of ${M.DETAILS}`;
      case 'stream': return 'one continuous run of thought\nnow → Bourton → Peter Walsh → now';
      case 'dial': { const k = M.dialStep(M.U(s, 'dial')); return `words read: ${k} of ${M.TONE_WORDS.length}\ntone: ${M.dialName(M.dialAt(M.U(s, 'dial')))}`; }
      case 'diction': { const u = M.U(s, 'diction'); return `the narrator’s words: ${M.tilesIn(u, M.DICTION.gilman.length)}\nplain words: ${M.tilesIn(u, M.DICTION.plain.length)}`; }
      case 'syntax': return `${M.SENTENCES} sentences, ${M.CLAUSES.length} clauses, no main verb\n“fog” ${M.FOG_ALL} times; ${M.FOG_OPEN} clauses open on it`;
      case 'omit': { const a = M.dukeAt(M.U(s, 'omit')), d = M.DUKE[Math.max(a.k, 0)]; return `line ${a.line} of ${M.DUCHESS.lines.length}\non: ${d.name}`; }
      case 'gap': return `says: calm\nshows: ${M.agitIn(M.U(s, 'gap'))} of ${M.AGIT_N} marks of agitation`;
      case 'voices': { const i = M.ruinAt(M.U(s, 'voices')); return `line ${i + 1}: ${M.RUINED_WHO[i] === 'friend' ? 'the friend' : '’Melia'}\nfriend ${M.RUIN_COUNT.friend} lines · ’Melia ${M.RUIN_COUNT.melia}`; }
      case 'shift': return 'red: the boy, then · blue: the man, now\nan illustration, not a measurement';
    }
    return '';
  },
});
