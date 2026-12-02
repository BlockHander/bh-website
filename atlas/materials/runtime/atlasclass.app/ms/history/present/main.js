// Chapter 9 of US history: conservatism and a global age (Period 9, 1980–present), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mon = t => { const y = Math.floor(t), m = Math.min(11, Math.floor((t - y) * 12)); return `${["Jan", "Feb", "Mac", "Apr", "Mei", "Jun", "Jul", "Ogo", "Sep", "Okt", "Nov", "Dis"][m]} ${y}`; };

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 22.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${Math.floor(y)}
Blok Soviet: ${M.leftBy(y)} daripada ${M.leftBy(3000)} negara telah memisahkan diri`; }
      case 'reagan': { const y = M.reaganYear(c), e = M.electionAt(y); return `${Math.floor(y)}   kadar cukai teratas ${M.topRate(y)}%   hutang persekutuan $${(M.debtAt(Math.min(y, 1989)) / 1000).toFixed(2)} trilion
Pilihan raya ${e.year}: ${e.r} ${e.ev[0]}, ${e.d} ${e.ev[1]} undi elektoral`; }
      case 'cold': { const y = M.coldYear(c), b = M.lastBreak(y); return `${mon(y)}   memisahkan diri: ${M.leftBy(y)} daripada ${M.leftBy(3000)}${b ? `\n${M.nameOf(b.country)}: ${b.what}` : ''}`; }
      case 'econ': { const y = M.econYear(c), uy = Math.max(y, 1983); return `${Math.floor(y)}   pembuatan ${M.lerpSeries(M.MFG, y).toFixed(1)}% pekerjaan   ahli kesatuan ${M.lerpSeries(M.UNION, uy).toFixed(1)}%${y < 1983 ? ' (1983)' : ''}
pekerjaan: pembuatan ${M.lerpSeries(M.MFG_N, y).toFixed(1)} J, perkhidmatan ${M.lerpSeries(M.SERV_N, y).toFixed(1)} J`; }
      case 'mig': { const k = Math.round(M.migK(c)), y = M.CENSUS[k], fb = M.FOREIGN.reduce((a, r) => r[0] <= y ? r : a); return `selepas banci ${y}: ${M.movedBy(k)} kerusi Dewan berpindah sejak 1980
kelahiran luar negara ${fb[2]}% rakyat Amerika (${fb[0]})`; }
      case 'war': { const y = M.warYear(c), yy = Math.min(Math.max(y, 2000.5), 2021.5); return `${mon(y)}   pengangguran ${M.unempAt(yy).toFixed(1)}%`; }
      case 'cause': { const y = M.causeYear(c); const last = M.EVENTS.filter(e => e.y <= y).pop(); return `${Math.floor(y)}${last ? `   terkini: ${last.name} (${last.y})` : ''}`; }
      default: return '';
    }
  },
});
