// Chapter 9 of AP World History: globalization, c. 1900–present (Unit 9), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const Y = y => Math.floor(y);
const last = (list, y) => { let k = null; for (const r of list) if (r.y <= y) k = r; return k; };

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 25 : clock }),   // every run is 30 s; at 25 every scene holds at its last year
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c), l = last(M.LINKS, y); return `${Y(y)}   世界人口 ${M.at(M.POP, y).toFixed(2)}十亿${l ? `
最新的联系：${l.name}，${l.y}` : ''}`; }
      case 'tech': { const y = M.yieldYear(c); return `横渡大西洋：${M.CROSS.map(r => `${r.who.split(' ').pop()} ${r.h} h`).join(' · ')}
谷物单产 ${Y(y)}：每公顷 ${M.at(M.YIELD, y).toFixed(2)} 吨`; }
      case 'health': { const y = M.healthYear(c); return `${Y(y)}   预期寿命 ${M.at(M.LIFE, y).toFixed(1)} 岁
五岁前夭折的儿童：${M.at(M.CHILD, y).toFixed(1)}%`; }
      case 'env': { const y = M.envYear(c); return `${Y(y)}   二氧化碳排放 ${M.at(M.CO2, y).toFixed(1)}十亿吨/年
空气中 ${Math.round(M.at(M.PPM, y))} ppm（工业化之前约 ${M.PREIND}）`; }
      case 'econ': { const y = M.econYear(c), l = last(M.LIBERAL, y); return `${Y(y)}   贸易占世界产出的 ${M.at(M.TRADE, y).toFixed(0)}%${l ? `
转向市场：${l.country === 'USA' ? "美国" : l.country}，${l.y}（${l.who}）` : ''}`; }
      case 'rights': { const y = M.sufYear(c); return `${Y(y)}   普选权：地图上${M.sufLands}个国家和地区中有${M.sufCount(y)}个`; }
      case 'culture': { const y = M.cupYear(c), k = M.cupNow(y); return `${Y(y)}${k ? `   ${k[0]}年世界杯：${M.CUP_HOST[k[0]] || k[1][0]}` : ''}`; }
      case 'resist': { const y = M.resYear(c), p = last(M.PROTESTS, y); return `${Y(y)}${p ? `   ${p.name}, ${p.y}\n${p.what}` : ''}`; }
      case 'inst': { const y = M.unYear(c); return `${Y(y)}   联合国会员国：${M.unAt(y) || '—'}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Y(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
