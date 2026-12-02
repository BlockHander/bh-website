// Chapter 5 of AP World History: Revolutions, c. 1750–1900, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${x.toFixed(1)}%`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['rev', 'net'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 25.5 : clock }),   // every run is 30 s: 0.85 of each, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'atl': { const y = M.atlYear(c), e = M.eventAt(y, ['rev']); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'revs': { const y = M.atlYear(c), r = M.revAt(y); return `${Math.round(y)}${r ? `\n${r.name}, ${r.y}: ${r.text}` : ''}`; }
      case 'books': { const y = M.bookYear(c), b = M.bookNow(y); return `${Math.round(y)}${b ? `\n${b.who}, ${b.title} (${b.y})\n${b.idea}` : ''}`; }
      case 'engine': { const r = M.coalShown(c); return `분당 ${M.ENGINE.strokes / M.RUN * 60}회 왕복 (표시됨)
${r ? `영국의 석탄, ${r[0]}년: 약 ${r[1]}백만 톤` : ' '}`; }
      case 'world': { const y = M.shareYear(c); return `${Math.round(y)}년: 세계 제조업 점유율
영국 ${pc(M.shareAt('uk', y))} · 미국 ${pc(M.shareAt('usa', y))}
중국 ${pc(M.shareAt('china', y))} · 인도 ${pc(M.shareAt('india', y))}`; }
      case 'net': { const y = M.netYear(c), r = M.routeNow(y); return `${Math.round(y)}${r ? `\n${r.y}: ${r.name}` : ''}`; }
      case 'state': { const y = M.stateYear(c); return `${Math.round(y)}\n${y < M.EGYPT.to + 1 && y >= M.EGYPT.from ? "이집트: 무함마드 알리의 국영 공장" : y >= M.MEIJI.y ? "일본: 메이지 정부의 산업화" : ' '}${y >= M.WITTE.transsib ? `
시베리아 횡단 철도: ${Math.round(100 * M.transsibU(y))}% 완공` : ''}`; }
      case 'capital': return "자본: 주주 → 거래소 → 회사\n수익: 배당금이 주주에게 돌아감";
      case 'labor': { const y = M.labYear(c), h = M.hoursAt(y); return `${Math.round(y)}년: 13~18세의 법정 노동 시간(주당), ${h ? `${h} hours` : "한도 없음"}
${M.strikeOut(c) > 0.5 ? "노동자들이 파업 중이다" : "공장이 돌아가고 있다"}`; }
      case 'city': { const y = M.cityYear(c); return `${Math.round(y)}년: 맨체스터, 인구 약 ${Math.round(M.manchAt(y))},000명`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
