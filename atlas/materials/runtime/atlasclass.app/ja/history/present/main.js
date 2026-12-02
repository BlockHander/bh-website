// Chapter 9 of US history: conservatism and a global age (Period 9, 1980–present), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mon = t => { const y = Math.floor(t), m = Math.min(11, Math.floor((t - y) * 12)); return `${["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"][m]} ${y}`; };

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 22.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${Math.floor(y)}
ソ連圏:${M.leftBy(3000)}か国のうち${M.leftBy(y)}か国が離脱`; }
      case 'reagan': { const y = M.reaganYear(c), e = M.electionAt(y); return `${Math.floor(y)}   最高税率${M.topRate(y)}%   連邦債務$${(M.debtAt(Math.min(y, 1989)) / 1000).toFixed(2)}兆
${e.year}年の選挙:${e.r} ${e.ev[0]}、${e.d} ${e.ev[1]}選挙人票`; }
      case 'cold': { const y = M.coldYear(c), b = M.lastBreak(y); return `${mon(y)}   離脱:${M.leftBy(3000)}のうち${M.leftBy(y)}${b ? `\n${M.nameOf(b.country)}: ${b.what}` : ''}`; }
      case 'econ': { const y = M.econYear(c), uy = Math.max(y, 1983); return `${Math.floor(y)}   製造業は雇用の${M.lerpSeries(M.MFG, y).toFixed(1)}%   組合員${M.lerpSeries(M.UNION, uy).toFixed(1)}%${y < 1983 ? ' (1983)' : ''}
雇用:製造業${M.lerpSeries(M.MFG_N, y).toFixed(1)} M、サービス業${M.lerpSeries(M.SERV_N, y).toFixed(1)} M`; }
      case 'mig': { const k = Math.round(M.migK(c)), y = M.CENSUS[k], fb = M.FOREIGN.reduce((a, r) => r[0] <= y ? r : a); return `${y}年の国勢調査後:1980年以降に${M.movedBy(k)}議席が下院で移動
外国生まれはアメリカ人の${fb[2]}%(${fb[0]})`; }
      case 'war': { const y = M.warYear(c), yy = Math.min(Math.max(y, 2000.5), 2021.5); return `${mon(y)}   失業率${M.unempAt(yy).toFixed(1)}%`; }
      case 'cause': { const y = M.causeYear(c); const last = M.EVENTS.filter(e => e.y <= y).pop(); return `${Math.floor(y)}${last ? `   最新:${last.name}(${last.y})` : ''}`; }
      default: return '';
    }
  },
});
