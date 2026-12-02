// Chapter 9 of US history: conservatism and a global age (Period 9, 1980–present), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mon = t => { const y = Math.floor(t), m = Math.min(11, Math.floor((t - y) * 12)); return `${["jan.", "fev.", "mar.", "abr.", "maio", "jun.", "jul.", "ago.", "set.", "out.", "nov.", "dez."][m]} ${y}`; };

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 22.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${Math.floor(y)}
Bloco soviético: ${M.leftBy(y)} de ${M.leftBy(3000)} estados se separaram`; }
      case 'reagan': { const y = M.reaganYear(c), e = M.electionAt(y); return `${Math.floor(y)}   alíquota máxima ${M.topRate(y)}%   dívida federal $${(M.debtAt(Math.min(y, 1989)) / 1000).toFixed(2)} trilhões
Eleição de ${e.year}: ${e.r} ${e.ev[0]}, ${e.d} ${e.ev[1]} votos eleitorais`; }
      case 'cold': { const y = M.coldYear(c), b = M.lastBreak(y); return `${mon(y)}   separados: ${M.leftBy(y)} de ${M.leftBy(3000)}${b ? `\n${M.nameOf(b.country)}: ${b.what}` : ''}`; }
      case 'econ': { const y = M.econYear(c), uy = Math.max(y, 1983); return `${Math.floor(y)}   indústria ${M.lerpSeries(M.MFG, y).toFixed(1)}% dos empregos   sindicalizados ${M.lerpSeries(M.UNION, uy).toFixed(1)}%${y < 1983 ? ' (1983)' : ''}
empregos: indústria ${M.lerpSeries(M.MFG_N, y).toFixed(1)} M, serviços ${M.lerpSeries(M.SERV_N, y).toFixed(1)} M`; }
      case 'mig': { const k = Math.round(M.migK(c)), y = M.CENSUS[k], fb = M.FOREIGN.reduce((a, r) => r[0] <= y ? r : a); return `após o censo de ${y}: ${M.movedBy(k)} cadeiras da Câmara mudaram desde 1980
nascidos no exterior ${fb[2]}% dos americanos (${fb[0]})`; }
      case 'war': { const y = M.warYear(c), yy = Math.min(Math.max(y, 2000.5), 2021.5); return `${mon(y)}   desemprego ${M.unempAt(yy).toFixed(1)}%`; }
      case 'cause': { const y = M.causeYear(c); const last = M.EVENTS.filter(e => e.y <= y).pop(); return `${Math.floor(y)}${last ? `   mais recente: ${last.name} (${last.y})` : ''}`; }
      default: return '';
    }
  },
});
