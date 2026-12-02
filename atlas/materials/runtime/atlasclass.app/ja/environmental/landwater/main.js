// Chapter 5: land and water use, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const r = x => Math.round(x).toLocaleString('en-US');
const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 7.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'commons': { const n = M.cows(c); return `ウシ ${n} 頭　各 ${F(M.perCow(n), 1)} L　合計 ${r(M.total(n))} L
ウシがもう一頭：所有者 ${F(M.gainToHerder(n), 1)} L、牧草地 ${F(M.changeToAll(n), 1)} L`; }
      case 'clear': { const s = M.clearAt(c), up = M.cutSize(s) > 0.5; return `立っている木 ${M.N_TREES} 本のうち ${M.N_TREES - M.N_CUT + (up ? M.N_CUT : 0)} 本
${s.rain > 0.05 ? "雨：裸の区画が侵食される" : up ? (s.u > 0.5 ? "再び育つ区画" : "無傷の森林") : "区画は伐採済み"}`; }
      case 'green': { const y = M.grYear(c); return `年 ${Math.round(y)}
世界の穀物収量 ${F(M.yieldAt(y), 2)} t/ha`; }
      case 'till': return `施した窒素 ${M.FERT.applied} kg/ha
吸収 ${M.N_UPTAKE}　溶脱または流出 ${M.N_LOST}`;
      case 'irrig': return `失われた量：${M.IRRIG.map(m => `${m.name.toLowerCase()} ${pc(m.lost)}`).join('   ')}
農業は人間の淡水の約 ${pc(M.AG_SHARE)} を使う`;
      case 'pests': { const { g, t } = M.resAt(c), gg = t < 0.6 ? g : g + 1; return `世代 ${gg}
抵抗性 ${F(100 * M.pGen(gg), 1)}%`; }
      case 'cafo': return `CAFO：動物 ${M.CAFO.n} 頭、閉じ込めて穀物と大豆を与える
牧草地：同じ ${M.CAFO.n} 頭、はるかに広い土地で`;
      case 'graze': { const u = M.frac(c / M.GRAZE.run); return `休ませない放牧：草 ${pc(M.overGrass(u))}
輪換放牧：群れは牧区 ${M.padHerd(u) + 1}、どの牧区も ≥ 50%`; }
      case 'fish': { const t = Math.max(M.fishT(c), 0.05), N = M.fishN(t); return `年 ${F(t, 1)}　資源量 ${r(N)} 千 t
再生 ${r(M.regrow(N))}　漁獲 ${M.fishCatch(t)}　MSY ${M.MSY}`; }
      case 'mine': { const s = M.stripAt(c); return `${s.back > 0 ? "埋め戻しと復旧" : `${M.STRIP.n} 区画のうち ${s.k + 1} 区画`}
鉱石の金属含有率 ${F(100 * M.ORE.grade, 1)}%：鉱石 ${M.rockPer(M.ORE.grade)} t / 金属 t`; }
      case 'urban': { const h = M.ghHead(c), w = M.table(M.GH.well, h); return `井戸での地下水面 ${F(w, 2)} m
塩水は ${r(M.iface(M.GH.well, h))} m 下　井戸 ${M.GH.wellDepth} m：${M.wellSalty(h) ? 'salty' : 'fresh'}`; }
      case 'foot': return `フットプリント ${M.FOOT.per} gha　バイオキャパシティ 一人あたり ${M.FOOT.bio} gha
地球 ${F(M.EARTHS, 2)} 個分　365 日のうち ${Math.floor(M.footDay(c)) + 1} 日目`;
      case 'yield': return `再生 ${M.YLD.R}/年　収穫 ${r(M.harvest(c))}/年
資源量 ${r(M.stock(c))}`;
      case 'runoff': return M.COVER.map(v => `${v.imp.padEnd(8)} 流出 ${String(v.run).padStart(2)}%　浸透 ${v.shallow + v.deep}%`).join('\n');
      case 'ipm': { const d = Math.max(M.ipmT(c), 0.2); return `日 ${Math.round(d)}　アブラムシ 株あたり ${r(M.aphids(d))} 匹
しきい値 ${M.IPM.thr}　防除なし：${r(M.aphidsFree(d))}`; }
      case 'terrace': return "下向きの畝：土が流される\n棚田：各段に水がとどまる";
      case 'aqua': return `養殖：水生動物の生産の ${pc(M.AQUA.share)}（${M.AQUA.year}）`;
      case 'forest': { const m = Array.from({ length: M.STAND.n }, (_, i) => M.treeAge(i, c)).filter(a => a >= M.STAND.cutAt).length; return `${M.STAND.n} 本の木、${m} 本に伐採の印
林床の燃料 ${pc(M.fuel(c))}`; }
    }
    return '';
  },
});
