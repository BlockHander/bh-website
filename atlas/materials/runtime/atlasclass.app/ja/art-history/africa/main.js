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
${M.UNIT.works}作品中${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length}作品目`; }
      case 'djenne': return `${M.monthOf(u)}
市場より${M.DJENNE.plat} m高い台`;
      case 'benin': return `首長${Math.round(M.RANKS[0].h * 100)}%、戦士${Math.round(M.RANKS[1].h * 100)}%
従者${Math.round(M.RANKS[2].h * 100)}%(高さに対する割合)`;
      case 'stool': return `${M.tipU(u) > 0.5 ? "横向きに、自分の床几の上に" : "空から降りてくる"}
座られることも、地面に置かれることもない`;
      case 'ndop': return `${M.NDOP.cm} cm
頭は像の約三分の一`;
      case 'nkisi': return `誓いごとに釘を一本
${M.NKISI.cm} cm`;
      case 'pwo': return "女性の顔\n男性が踊る";
      case 'ikenga': return "角:意欲\nナイフ:右手";
      case 'aka': return "ビーズ:富\n象とヒョウ:王";
      case 'olowe': return `${work(180).artist}\n${work(180).date}`;
      case 'mblo': return "仮面とモデル\n演じられる肖像";
      case 'sowei': return "女性がつける\nサンデの入会儀礼";
      case 'lukasa': return `ビーズ${M.LUKASA.stops}個中${Math.min(Math.floor(M.readU(u) * (M.LUKASA.stops - 1)) + 1, M.LUKASA.stops)}個目
声に出して読まれ、同じ読みは二度とない`;
      case 'byeri': return `${M.byeriState(u)}\n${work(179).date}`;
      case 'zimbabwe': { const r = M.readingAt(u); return u < 0.5 ? `壁:高さ${M.ZIMB.h} m、長さ${M.ZIMB.len} m
塔:${M.ZIMB.tower} m` : `${r.y}\n${r.who}`; }
    }
    return '';
  },
});
