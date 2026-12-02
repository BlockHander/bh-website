// Unit 6 of AP Art History: Africa, 1100–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { work } from '../works.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': { const y = M.mapYear(u); return `${y} CE
${M.UNIT.works}점 중 ${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length}번째 작품`; }
      case 'djenne': return `${M.monthOf(u)}
시장보다 ${M.DJENNE.plat} m 높은 단`;
      case 'benin': return `족장 ${Math.round(M.RANKS[0].h * 100)}%, 전사 ${Math.round(M.RANKS[1].h * 100)}%
시종 ${Math.round(M.RANKS[2].h * 100)}%의 높이`;
      case 'stool': return `${M.tipU(u) > 0.5 ? "옆으로 눕혀 자기 의자 위에" : "하늘에서 내려옴"}
결코 앉지 않고, 결코 땅에 닿지 않음`;
      case 'ndop': return `${M.NDOP.cm} cm
머리가 몸의 약 삼분의 일`;
      case 'nkisi': return `맹세마다 못 하나
${M.NKISI.cm} cm`;
      case 'pwo': return "여성의 얼굴\n남자가 춤춤";
      case 'ikenga': return "뿔: 추진력\n칼: 오른손";
      case 'aka': return "구슬: 부\n코끼리와 표범: 왕";
      case 'olowe': return `${work(180).artist}\n${work(180).date}`;
      case 'mblo': return "가면과 모델\n공연 속의 초상";
      case 'sowei': return "여성이 씀\n산데 입문 의례";
      case 'lukasa': return `${M.LUKASA.stops}개 중 ${Math.min(Math.floor(M.readU(u) * (M.LUKASA.stops - 1)) + 1, M.LUKASA.stops)}번째 구슬
소리 내어 읽으며, 같은 적이 없음`;
      case 'byeri': return `${M.byeriState(u)}\n${work(179).date}`;
      case 'zimbabwe': { const r = M.readingAt(u); return u < 0.5 ? `벽 높이 ${M.ZIMB.h} m, 길이 ${M.ZIMB.len} m
탑 ${M.ZIMB.tower} m` : `${r.y}\n${r.who}`; }
    }
    return '';
  },
});
