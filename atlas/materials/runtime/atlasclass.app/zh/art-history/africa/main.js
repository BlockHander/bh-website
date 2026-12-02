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
      case 'map': { const y = M.mapYear(u); return `公元 ${y} 年
第 ${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} 件,共 ${M.UNIT.works} 件`; }
      case 'djenne': return `${M.monthOf(u)}
平台高出集市 ${M.DJENNE.plat} m`;
      case 'benin': return `首领 ${Math.round(M.RANKS[0].h * 100)}%,武士 ${Math.round(M.RANKS[1].h * 100)}%
侍从 ${Math.round(M.RANKS[2].h * 100)}%(占总高度)`;
      case 'stool': return `${M.tipU(u) > 0.5 ? "侧置,置于它自己的凳上" : "从天而降"}
从不被人坐,也从不落地`;
      case 'ndop': return `${M.NDOP.cm} cm
头约占像高的三分之一`;
      case 'nkisi': return `每立一个誓,钉一枚钉
${M.NKISI.cm} cm`;
      case 'pwo': return "女性的面孔\n由男子来跳";
      case 'ikenga': return "角:冲力\n刀:右手";
      case 'aka': return "珠:财富\n象与豹:国王";
      case 'olowe': return `${work(180).artist}\n${work(180).date}`;
      case 'mblo': return "面具与被刻画者\n表演中的肖像";
      case 'sowei': return "由女性佩戴\n桑德会入会仪式";
      case 'lukasa': return `第 ${Math.min(Math.floor(M.readU(u) * (M.LUKASA.stops - 1)) + 1, M.LUKASA.stops)} 颗珠,共 ${M.LUKASA.stops} 颗
高声诵读,从不重样`;
      case 'byeri': return `${M.byeriState(u)}\n${work(179).date}`;
      case 'zimbabwe': { const r = M.readingAt(u); return u < 0.5 ? `墙高 ${M.ZIMB.h} m,长 ${M.ZIMB.len} m
塔高 ${M.ZIMB.tower} m` : `${r.y}\n${r.who}`; }
    }
    return '';
  },
});
