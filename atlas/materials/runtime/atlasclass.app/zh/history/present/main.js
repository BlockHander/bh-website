// Chapter 9 of US history: conservatism and a global age (Period 9, 1980–present), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mon = t => { const y = Math.floor(t), m = Math.min(11, Math.floor((t - y) * 12)); return `${["1 月", "2 月", "3 月", "4 月", "5月", "6 月", "7 月", "8 月", "9 月", "10 月", "11 月", "12 月"][m]} ${y}`; };

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 22.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${Math.floor(y)}
苏联阵营：${M.leftBy(3000)} 个国家中有 ${M.leftBy(y)} 个已脱离`; }
      case 'reagan': { const y = M.reaganYear(c), e = M.electionAt(y); return `${Math.floor(y)}   最高税率 ${M.topRate(y)}%   联邦债务 $${(M.debtAt(Math.min(y, 1989)) / 1000).toFixed(2)} 万亿
${e.year}年大选：${e.r} ${e.ev[0]}，${e.d} ${e.ev[1]} 张选举人票`; }
      case 'cold': { const y = M.coldYear(c), b = M.lastBreak(y); return `${mon(y)}   已脱离：${M.leftBy(3000)} 个中的 ${M.leftBy(y)} 个${b ? `\n${M.nameOf(b.country)}: ${b.what}` : ''}`; }
      case 'econ': { const y = M.econYear(c), uy = Math.max(y, 1983); return `${Math.floor(y)}   制造业占就业 ${M.lerpSeries(M.MFG, y).toFixed(1)}%   工会会员 ${M.lerpSeries(M.UNION, uy).toFixed(1)}%${y < 1983 ? ' (1983)' : ''}
工作岗位：制造业 ${M.lerpSeries(M.MFG_N, y).toFixed(1)} 百万，服务业 ${M.lerpSeries(M.SERV_N, y).toFixed(1)} 百万`; }
      case 'mig': { const k = Math.round(M.migK(c)), y = M.CENSUS[k], fb = M.FOREIGN.reduce((a, r) => r[0] <= y ? r : a); return `${y}年人口普查后：自 1980 年以来 ${M.movedBy(k)} 个众议院席位发生转移
外国出生者占美国人口的 ${fb[2]}%（${fb[0]}）`; }
      case 'war': { const y = M.warYear(c), yy = Math.min(Math.max(y, 2000.5), 2021.5); return `${mon(y)}   失业率 ${M.unempAt(yy).toFixed(1)}%`; }
      case 'cause': { const y = M.causeYear(c); const last = M.EVENTS.filter(e => e.y <= y).pop(); return `${Math.floor(y)}${last ? `   最新：${last.name}（${last.y}）` : ''}`; }
      default: return '';
    }
  },
});
