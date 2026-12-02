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
      case 'map': { const y = M.mapYear(u); return `西元 ${y} 年
第 ${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} 件，共 ${M.UNIT.works} 件作品`; }
      case 'djenne': return `${M.monthOf(u)}
平台高出市場 ${M.DJENNE.plat} m`;
      case 'benin': return `酋長佔高度的 ${Math.round(M.RANKS[0].h * 100)}%，戰士 ${Math.round(M.RANKS[1].h * 100)}%
侍從 ${Math.round(M.RANKS[2].h * 100)}%`;
      case 'stool': return `${M.tipU(u) > 0.5 ? "側放，置於它自己的凳上" : "從天而降"}
從不被坐，也從不落地`;
      case 'ndop': return `${M.NDOP.cm} cm
頭約佔人像的三分之一`;
      case 'nkisi': return `每個誓約一根釘
${M.NKISI.cm} cm`;
      case 'pwo': return "女性的臉\n由男子舞動";
      case 'ikenga': return "角：驅動力\n刀：在右手";
      case 'aka': return "珠子：財富\n象與豹：國王";
      case 'olowe': return `${work(180).artist}\n${work(180).date}`;
      case 'mblo': return "面具與被描繪者\n表演中的肖像";
      case 'sowei': return "由女性佩戴\n桑德入會儀式";
      case 'lukasa': return `第 ${Math.min(Math.floor(M.readU(u) * (M.LUKASA.stops - 1)) + 1, M.LUKASA.stops)} 顆珠，共 ${M.LUKASA.stops} 顆
大聲誦讀，從不重複`;
      case 'byeri': return `${M.byeriState(u)}\n${work(179).date}`;
      case 'zimbabwe': { const r = M.readingAt(u); return u < 0.5 ? `牆高 ${M.ZIMB.h} m，長 ${M.ZIMB.len} m
塔高 ${M.ZIMB.tower} m` : `${r.y}\n${r.who}`; }
    }
    return '';
  },
});
