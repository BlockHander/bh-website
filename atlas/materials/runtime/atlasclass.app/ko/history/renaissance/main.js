// Chapter 1 of AP European History: Renaissance and exploration, c. 1450–1648, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => x.toLocaleString('en-US');

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['north', 'mon', 'ex', 'sl'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 33.5 : clock }),   // every run is 40 s (the press and ship 10 s and 20 s): most of each is drawn by 33.5
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': case 'mon': { const y = M.coverYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'ctx': { const y = M.ctxYear(c), on = M.ctxNow(y); return `${Math.round(y)}${on.length ? `\n${on.map(e => e.name).join(' · ')}` : ''}`; }
      case 'persp': { const d = M.perspD(c), [, y] = M.project(M.PERSP.cols / 2, d); return `바닥 모서리는 ${d.toFixed(1)}칸 뒤에 있어
창 위 ${y.toFixed(2)} 높이에 그려진다(지평선은 ${M.PERSP.eye})`; }
      case 'north': { const v = M.travelNow(c); return `${v.who}\n${v.text}`; }
      case 'press': return `${M.pressPhase(M.pressU(c))}
인쇄한 종이: ${M.pressCount(c)}`;
      case 'ship': return `${M.tack(c) > 0 ? 'starboard' : 'port'} 태크, 바람을 거슬러 나아가는 중`;
      case 'riv': { const y = M.rivYear(c), v = M.voyNow(y); return `${Math.round(y)}${v ? `
가장 최근 항해: ${v.who.split(' and ')[0]}, ${v.years}` : ''}`; }
      case 'ex': { const e = M.exNow(c); return e ? `${e.to === 'eu' ? "유럽으로" : "아메리카로"}: ${e.name}` : ' '; }
      case 'sl': { const y = M.slYear(c), r = M.embarkedIn(y); return `${Math.round(y)}${r ? `
승선 ${r[0]}–${r[1]}: ${n(r[2])}` : ''}`; }
      case 'field': return M.enclosed(c) > 0.5 ? "인클로저: 산울타리 친 줄무늬 땅, 땅 위의 양" : `윤작 ${M.rotYear(c) + 1}년째: 밭 A ${M.cropOf(0, M.rotYear(c)).split(' (')[0]}`;
      case 'cause': { const l = M.linkNow(c); return l ? `${M.card(l[0]).name}\n→ ${M.card(l[1]).name}` : ' '; }
      default: return '';
    }
  },
});
