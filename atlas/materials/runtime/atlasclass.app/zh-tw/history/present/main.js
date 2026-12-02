// Chapter 9 of US history: conservatism and a global age (Period 9, 1980–present), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mon = t => { const y = Math.floor(t), m = Math.min(11, Math.floor((t - y) * 12)); return `${["1 月", "2 月", "3 月", "4 月", "五月", "6 月", "7 月", "8 月", "9 月", "10 月", "11 月", "12 月"][m]} ${y}`; };

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 22.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${Math.floor(y)}
蘇聯集團：${M.leftBy(3000)} 個國家中有 ${M.leftBy(y)} 個脫離`; }
      case 'reagan': { const y = M.reaganYear(c), e = M.electionAt(y); return `${Math.floor(y)}   最高稅率 ${M.topRate(y)}%   聯邦債務 $${(M.debtAt(Math.min(y, 1989)) / 1000).toFixed(2)} 兆
${e.year}年選舉：${e.r} ${e.ev[0]}，${e.d} ${e.ev[1]} 張選舉人票`; }
      case 'cold': { const y = M.coldYear(c), b = M.lastBreak(y); return `${mon(y)}   已脫離：${M.leftBy(3000)} 個中的 ${M.leftBy(y)} 個${b ? `\n${M.nameOf(b.country)}: ${b.what}` : ''}`; }
      case 'econ': { const y = M.econYear(c), uy = Math.max(y, 1983); return `${Math.floor(y)}   製造業占就業 ${M.lerpSeries(M.MFG, y).toFixed(1)}%   工會會員 ${M.lerpSeries(M.UNION, uy).toFixed(1)}%${y < 1983 ? ' (1983)' : ''}
工作：製造業 ${M.lerpSeries(M.MFG_N, y).toFixed(1)} M，服務業 ${M.lerpSeries(M.SERV_N, y).toFixed(1)} M`; }
      case 'mig': { const k = Math.round(M.migK(c)), y = M.CENSUS[k], fb = M.FOREIGN.reduce((a, r) => r[0] <= y ? r : a); return `${y}年人口普查後：1980 年以來有 ${M.movedBy(k)} 個眾議院席次移動
外國出生者占美國人的 ${fb[2]}%（${fb[0]}）`; }
      case 'war': { const y = M.warYear(c), yy = Math.min(Math.max(y, 2000.5), 2021.5); return `${mon(y)}   失業率 ${M.unempAt(yy).toFixed(1)}%`; }
      case 'cause': { const y = M.causeYear(c); const last = M.EVENTS.filter(e => e.y <= y).pop(); return `${Math.floor(y)}${last ? `   最新：${last.name}（${last.y}）` : ''}`; }
      default: return '';
    }
  },
});
