// Chapter 9 of US history: conservatism and a global age (Period 9, 1980–present), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mon = t => { const y = Math.floor(t), m = Math.min(11, Math.floor((t - y) * 12)); return `${["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"][m]} ${y}`; };

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 22.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${Math.floor(y)}
소련 블록: ${M.leftBy(3000)}개 국가 중 ${M.leftBy(y)}개 이탈`; }
      case 'reagan': { const y = M.reaganYear(c), e = M.electionAt(y); return `${Math.floor(y)}   최고 세율 ${M.topRate(y)}%   연방 부채 $${(M.debtAt(Math.min(y, 1989)) / 1000).toFixed(2)}조
${e.year}년 선거: ${e.r} ${e.ev[0]}, ${e.d} 선거인단 ${e.ev[1]}표`; }
      case 'cold': { const y = M.coldYear(c), b = M.lastBreak(y); return `${mon(y)}   이탈: ${M.leftBy(3000)}개 중 ${M.leftBy(y)}개${b ? `\n${M.nameOf(b.country)}: ${b.what}` : ''}`; }
      case 'econ': { const y = M.econYear(c), uy = Math.max(y, 1983); return `${Math.floor(y)}   제조업 일자리 비중 ${M.lerpSeries(M.MFG, y).toFixed(1)}%   노조원 ${M.lerpSeries(M.UNION, uy).toFixed(1)}%${y < 1983 ? ' (1983)' : ''}
일자리: 제조업 ${M.lerpSeries(M.MFG_N, y).toFixed(1)} M, 서비스업 ${M.lerpSeries(M.SERV_N, y).toFixed(1)} M`; }
      case 'mig': { const k = Math.round(M.migK(c)), y = M.CENSUS[k], fb = M.FOREIGN.reduce((a, r) => r[0] <= y ? r : a); return `${y}년 인구 조사 이후: 1980년 이래 하원 의석 ${M.movedBy(k)}석 이동
미국인 중 외국 출생 ${fb[2]}% (${fb[0]})`; }
      case 'war': { const y = M.warYear(c), yy = Math.min(Math.max(y, 2000.5), 2021.5); return `${mon(y)}   실업률 ${M.unempAt(yy).toFixed(1)}%`; }
      case 'cause': { const y = M.causeYear(c); const last = M.EVENTS.filter(e => e.y <= y).pop(); return `${Math.floor(y)}${last ? `   최신: ${last.name} (${last.y})` : ''}`; }
      default: return '';
    }
  },
});
