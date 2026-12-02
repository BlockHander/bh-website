// Chapter 9 of US history: conservatism and a global age (Period 9, 1980–present), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mon = t => { const y = Math.floor(t), m = Math.min(11, Math.floor((t - y) * 12)); return `${["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"][m]} ${y}`; };

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 22.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${Math.floor(y)}
Blok Soviet: ${M.leftBy(y)} dari ${M.leftBy(3000)} negara memisahkan diri`; }
      case 'reagan': { const y = M.reaganYear(c), e = M.electionAt(y); return `${Math.floor(y)}   tarif pajak tertinggi ${M.topRate(y)}%   utang federal $${(M.debtAt(Math.min(y, 1989)) / 1000).toFixed(2)} triliun
Pemilu ${e.year}: ${e.r} ${e.ev[0]}, ${e.d} ${e.ev[1]} suara elektoral`; }
      case 'cold': { const y = M.coldYear(c), b = M.lastBreak(y); return `${mon(y)}   memisahkan diri: ${M.leftBy(y)} dari ${M.leftBy(3000)}${b ? `\n${M.nameOf(b.country)}: ${b.what}` : ''}`; }
      case 'econ': { const y = M.econYear(c), uy = Math.max(y, 1983); return `${Math.floor(y)}   manufaktur ${M.lerpSeries(M.MFG, y).toFixed(1)}% dari pekerjaan   anggota serikat ${M.lerpSeries(M.UNION, uy).toFixed(1)}%${y < 1983 ? ' (1983)' : ''}
pekerjaan: manufaktur ${M.lerpSeries(M.MFG_N, y).toFixed(1)} jt, jasa ${M.lerpSeries(M.SERV_N, y).toFixed(1)} jt`; }
      case 'mig': { const k = Math.round(M.migK(c)), y = M.CENSUS[k], fb = M.FOREIGN.reduce((a, r) => r[0] <= y ? r : a); return `setelah sensus ${y}: ${M.movedBy(k)} kursi DPR berpindah sejak 1980
kelahiran luar negeri ${fb[2]}% dari warga Amerika (${fb[0]})`; }
      case 'war': { const y = M.warYear(c), yy = Math.min(Math.max(y, 2000.5), 2021.5); return `${mon(y)}   pengangguran ${M.unempAt(yy).toFixed(1)}%`; }
      case 'cause': { const y = M.causeYear(c); const last = M.EVENTS.filter(e => e.y <= y).pop(); return `${Math.floor(y)}${last ? `   terbaru: ${last.name} (${last.y})` : ''}`; }
      default: return '';
    }
  },
});
