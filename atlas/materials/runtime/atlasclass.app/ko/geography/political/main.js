// Chapter 4 of AP Human Geography: political patterns and processes (Unit 4), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const Y = y => Math.floor(y);

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 21.5 : clock }),   // every run is 30 s; at 21.5 the years are late and each turn mid-way
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const e = M.coverNow(c); return `${e.name}: ${e.what}
유엔 회원국 ${M.UN.members}개국`; }
      case 'nation': { const k = M.kindNow(c); return `${k.name}: ${k.eg}
쿠르드인: ${M.KURDS.states.length}개 나라에 약 ${M.KURDS.lo}–${M.KURDS.hi}백만 명`; }
      case 'process': { const y = M.afYear(c); return `${Y(y)}   독립: 아프리카 ${M.AF_STATES.length}개국 중 ${M.afFree(y)}개국
아직 독립하지 못함: ${M.AF_STATES.length - M.afFree(y)}`; }
      case 'power': { const k = M.chokeNow(c); return `${k.name}\n${k.what}`; }
      case 'types': { const b = M.BTYPES[M.btypeNow(c).k]; return `${b.name}: ${b.eg} (${b.when})\n${b.note}`; }
      case 'sea': { const d = M.shipAt(c), s = M.stageNow(c); return `배가 ${Math.round(d)} nmi(${Math.round(d * M.NMI)} km) 나감: ${M.zoneAt(d)}
경계 ${s.name}: ${s.what}`; }
      case 'district': { const P = M.PLANS[M.planNow(c).k], r = M.seats(P); return `${P.name}: 빨강 ${r.red}석, 파랑 ${r.blue}석
득표: 빨강 ${M.VOTES.red}, 파랑 ${M.VOTES.blue}`; }
      case 'govern': return `지도의 연방 국가: ${M.FEDERAL.length}
권력을 이양한 단일 국가: ${M.DEVOLVED.length}`;
      case 'devo': { const r = M.DEVO[M.devoNow(c).k]; return `${r.name}: ${r.f.map(i => M.FACTORS[i]).join(', ')}\n${r.what}`; }
      case 'sover': { const y = M.euYear(c); return `${Y(y)}   EU 회원국: ${M.euCount(y)}
분리로 태어난 국가: ${M.newCount(y)}`; }
      case 'forces': { const s = M.sums(c); return `원심력 ${s.out.toFixed(1)} · 구심력 ${s.inn.toFixed(1)}
${s.net >= 0 ? "국가가 유지됨" : "국가가 갈라짐"}`; }
      default: return '';
    }
  },
});
