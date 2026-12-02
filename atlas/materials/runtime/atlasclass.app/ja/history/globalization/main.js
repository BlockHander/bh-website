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
      case 'cover': { const y = M.coverYear(c), l = last(M.LINKS, y); return `${Y(y)}   世界人口 ${M.at(M.POP, y).toFixed(2)}十億${l ? `
最新のつながり:${l.name}、${l.y}` : ''}`; }
      case 'tech': { const y = M.yieldYear(c); return `大西洋横断:${M.CROSS.map(r => `${r.who.split(' ').pop()} ${r.h} h`).join(' · ')}
穀物収量 ${Y(y)}:${M.at(M.YIELD, y).toFixed(2)} t/ヘクタール`; }
      case 'health': { const y = M.healthYear(c); return `${Y(y)}   平均寿命 ${M.at(M.LIFE, y).toFixed(1)}歳
5歳未満で亡くなる子ども:${M.at(M.CHILD, y).toFixed(1)}%`; }
      case 'env': { const y = M.envYear(c); return `${Y(y)}   CO₂排出量 年${M.at(M.CO2, y).toFixed(1)}十億t
大気中 ${Math.round(M.at(M.PPM, y))} ppm(産業化以前は約${M.PREIND})`; }
      case 'econ': { const y = M.econYear(c), l = last(M.LIBERAL, y); return `${Y(y)}   貿易は世界の産出の${M.at(M.TRADE, y).toFixed(0)}%${l ? `
市場に向かった国:${l.country === 'USA' ? "アメリカ合衆国" : l.country}、${l.y}(${l.who})` : ''}`; }
      case 'rights': { const y = M.sufYear(c); return `${Y(y)}   普通選挙:地図上の${M.sufLands}の国・地域のうち${M.sufCount(y)}`; }
      case 'culture': { const y = M.cupYear(c), k = M.cupNow(y); return `${Y(y)}${k ? `   ワールドカップ${k[0]}:${M.CUP_HOST[k[0]] || k[1][0]}` : ''}`; }
      case 'resist': { const y = M.resYear(c), p = last(M.PROTESTS, y); return `${Y(y)}${p ? `   ${p.name}, ${p.y}\n${p.what}` : ''}`; }
      case 'inst': { const y = M.unYear(c); return `${Y(y)}   国際連合の加盟国:${M.unAt(y) || '—'}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Y(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
