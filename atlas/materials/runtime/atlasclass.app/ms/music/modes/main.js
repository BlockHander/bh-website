// Chapter 8: modes and form (the seven modes; phrases, periods, phrase groups; common sections), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { T } = M;
const sh = n => T.show(n, false);

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ladder': { const a = M.ladderAt(s); return `${sh(a.sc[0])} ${M.NAME(a.m)}: ${a.sc.map(sh).join(' ')}
${M.steps(a.sc).join(' ')} · ketiga ${M.family(a.m)}`; }
      case 'bright': case 'dark': { const a = M.cmpAt(s, page.scene); return `${sh(a.C.tonic)} ${M.NAME(a.m)}\n${M.altText(a.m) ? `${M.altText(a.m)} against ${M.refName(a.m)}` : `= ${M.refName(a.m)}`}`; }
      case 'find': return `final D · ketiga F (minor) · B♮
D ${M.NAME(M.FIND_MODE[0])}`;
      case 'letters': { const i = Math.min(Math.floor(M.U(s, 'letters') * 4), 3); return `frasa ${i + 1} daripada 4: ${M.ROW_L[i]}
${M.CAD_NAME[M.cadence(M.ROW[i])]}`; }
      case 'period': return `anteseden ${M.cadence('a')} → konsekuen ${M.cadence('a2')}
selari: ${M.letters(M.PARALLEL).join(' ')} · kontras: ${M.letters(M.CONTRAST).join(' ')}`;
      case 'group': return `${M.GROUP_L.join(' ')}\n${M.GROUP.map(M.cadence).join(' · ')}`;
      case 'form': { const u = M.U(s, 'form'), a = M.sectionAt(M.SONG, u), b = M.sectionAt(M.PIECE, u); return `lagu: ${M.SONG[a.i][0]}
karya: ${M.PIECE[b.i][0]}`; }
    }
    return '';
  },
});
