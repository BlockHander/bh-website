// Chapter 9 of US history: conservatism and a global age (Period 9, 1980–present), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mon = t => { const y = Math.floor(t), m = Math.min(11, Math.floor((t - y) * 12)); return `${["ene", "feb", "mar", "abr", "mayo", "jun", "jul", "ago", "sep", "oct", "nov", "dic"][m]} ${y}`; };

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 22.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${Math.floor(y)}
Bloque soviético: ${M.leftBy(y)} de ${M.leftBy(3000)} estados separados`; }
      case 'reagan': { const y = M.reaganYear(c), e = M.electionAt(y); return `${Math.floor(y)}   tasa máxima de impuestos ${M.topRate(y)}%   deuda federal $${(M.debtAt(Math.min(y, 1989)) / 1000).toFixed(2)} billones
elección de ${e.year}: ${e.r} ${e.ev[0]}, ${e.d} ${e.ev[1]} votos electorales`; }
      case 'cold': { const y = M.coldYear(c), b = M.lastBreak(y); return `${mon(y)}   separados: ${M.leftBy(y)} de ${M.leftBy(3000)}${b ? `\n${M.nameOf(b.country)}: ${b.what}` : ''}`; }
      case 'econ': { const y = M.econYear(c), uy = Math.max(y, 1983); return `${Math.floor(y)}   manufactura ${M.lerpSeries(M.MFG, y).toFixed(1)}% de los empleos   afiliados a sindicatos ${M.lerpSeries(M.UNION, uy).toFixed(1)}%${y < 1983 ? ' (1983)' : ''}
empleos: manufactura ${M.lerpSeries(M.MFG_N, y).toFixed(1)} M, servicios ${M.lerpSeries(M.SERV_N, y).toFixed(1)} M`; }
      case 'mig': { const k = Math.round(M.migK(c)), y = M.CENSUS[k], fb = M.FOREIGN.reduce((a, r) => r[0] <= y ? r : a); return `tras el censo de ${y}: ${M.movedBy(k)} escaños de la Cámara movidos desde 1980
nacidos en el extranjero ${fb[2]}% de los estadounidenses (${fb[0]})`; }
      case 'war': { const y = M.warYear(c), yy = Math.min(Math.max(y, 2000.5), 2021.5); return `${mon(y)}   desempleo ${M.unempAt(yy).toFixed(1)}%`; }
      case 'cause': { const y = M.causeYear(c); const last = M.EVENTS.filter(e => e.y <= y).pop(); return `${Math.floor(y)}${last ? `   más reciente: ${last.name} (${last.y})` : ''}`; }
      default: return '';
    }
  },
});
