// Chapter 4 of AP African American Studies: Movements and Debates, 1940s–2000s, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => x.toLocaleString('en-US');

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 24 : clock }),   // every run is 30 s: 0.8 of each, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'world': { const y = M.worldYear(c), l = M.linkNow(y); return `${Math.round(y)} · 1950년 이후 독립: ${M.independentBy(y)}${l ? `\n${l.y}: ${l.what}` : ''}`; }
      case 'war': return `재향군인 대출, 미시시피 13개 도시, ${M.LOANS.year}: ${n(M.LOANS.total)}건 중 ${n(M.loansShown(c))}건
흑인 재향군인에게: ${M.LOANS.black}`;
      case 'brown': { const y = M.brownYear(c), e = M.lawAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'city': return "A “Best” · B “Still Desirable”\nC “Definitely Declining” · D “Hazardous”";
      case 'orgs': { const y = M.orgYear(c), r = M.REG.find(q => q.st === 'Miss.'); return `${Math.round(y)}
미시시피, 흑인 유권자 등록: ${r.before}% (1965) → ${r.after}% (1967)`; }
      case 'women': return `뉴욕시 학교 보이콧, ${M.WOMEN.boycott}
학생 ${n(M.WOMEN.boycotters)}명 중 ${n(M.boycottShown(c) * M.BOYCOTT_PER)}명`;
      case 'songs': return M.callU(c) < 0.5 ? "콜: 선창자가 구절을 먼저 부른다" : "응답: 합창이 받아 부른다";
      case 'power': { const r = M.rowNow(c); return `${r.name}
민권운동: ${r.cr}
블랙 파워: ${r.bp}`; }
      case 'inter': return M.meet(c) > 0.95 ? "인종 × 젠더 × 계급: 이들이 만나는 지점" : "인종, 젠더, 계급";
      case 'data': return `가계 중위 자산, ${M.WEALTH.y}: $${n(M.WEALTH.black)} (흑인), $${n(M.WEALTH.white)} (백인)
흑인 선출직 공직자: 약 ${n(M.OFFICIALS[0][1])} (${M.OFFICIALS[0][0]}) → 약 ${n(M.OFFICIALS[1][1])} (${M.OFFICIALS[1][0]})`;
      case 'culture': { const y = M.musicYear(c), g = M.GENRES.filter(q => q.y <= y).pop(); return `${Math.round(y)}${g ? `\nnewest: ${g.name}` : ''}`; }
      case 'future': { const y = M.futureYear(c), e = M.sciAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
