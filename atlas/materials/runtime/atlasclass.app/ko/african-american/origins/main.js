// Chapter 1 of AP African American Studies: origins of the African diaspora, ~900 BCE–16th century, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['bantu', 'sudan', 'kongo'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 21 : clock }),   // every run is 30 s: 0.7 of each, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'zones': { const z = M.zoneNow(c); return z ? `${z.name}\n${z.life}` : "다섯 기후대, 큰 강 다섯 개"; }
      case 'bantu': { const y = M.bantuYear(c), w = M.WAVES.filter(v => y >= v.d0).map(v => v.name); return `${M.yearText(y)}
반투어 사용자들이 ${w.length ? w[w.length - 1] : "고향에서"}로 이동한다`; }
      case 'anc': { const y = M.ancYear(c), e = M.ancEventAt(y); return `${M.yearText(y)}${e ? `\n${e.text}` : ''}`; }
      case 'sudan': { const y = M.sudYear(c), e = M.sudEventAt(y), em = M.empireAt(y); return `${Math.round(y)}: ${em.length ? em.join(', ') : "아직 제국 없음"}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'learn': return `북아메리카로: 기독교 사회에서 약 ${Math.round(M.FAITH.christian * 100)}%,
이슬람 사회에서 약 ${Math.round(M.FAITH.muslim * 100)}%`;
      case 'swahili': return M.frac(c / (M.RUN / 2)) < 0.5 ? `${M.MONSOON.out}
다우선이 스와힐리 해안으로 항해한다` : `${M.MONSOON.home}
다우선이 아라비아와 인도로 돌아간다`;
      case 'kongo': { const y = M.koYear(c), e = M.koEventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'iberia': { const y = M.ibYear(c), e = M.ibEventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
