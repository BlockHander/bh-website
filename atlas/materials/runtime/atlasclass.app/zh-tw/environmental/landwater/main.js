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
      case 'commons': { const n = M.cows(c); return `${n} 頭牛   每頭 ${F(M.perCow(n), 1)} L   總共 ${r(M.total(n))} L
再多一頭牛:飼主 ${F(M.gainToHerder(n), 1)} L,牧場 ${F(M.changeToAll(n), 1)} L`; }
      case 'clear': { const s = M.clearAt(c), up = M.cutSize(s) > 0.5; return `站立的樹 ${M.N_TREES - M.N_CUT + (up ? M.N_CUT : 0)}/${M.N_TREES}
${s.rain > 0.05 ? "下雨:裸露的區塊受到侵蝕" : up ? (s.u > 0.5 ? "區塊重新生長" : "森林完整") : "區塊已被清除"}`; }
      case 'green': { const y = M.grYear(c); return `第 ${Math.round(y)} 年
全球穀物單產 ${F(M.yieldAt(y), 2)} t/ha`; }
      case 'till': return `施氮量 ${M.FERT.applied} kg/ha
被吸收 ${M.N_UPTAKE}   淋溶或沖走 ${M.N_LOST}`;
      case 'irrig': return `損失:${M.IRRIG.map(m => `${m.name.toLowerCase()} ${pc(m.lost)}`).join('   ')}
農業使用約 ${pc(M.AG_SHARE)} 的人類淡水`;
      case 'pests': { const { g, t } = M.resAt(c), gg = t < 0.6 ? g : g + 1; return `第 ${gg} 代
抗藥性 ${F(100 * M.pGen(gg), 1)}%`; }
      case 'cafo': return `集中型動物飼養場:${M.CAFO.n} 隻動物被圈養,餵食穀物和大豆
牧場:同樣的 ${M.CAFO.n} 隻,需要大得多的土地`;
      case 'graze': { const u = M.frac(c / M.GRAZE.run); return `未休牧的放牧:牧草 ${pc(M.overGrass(u))}
輪牧:牛群在圍欄區 ${M.padHerd(u) + 1},每個圍欄區都 ≥ 50%`; }
      case 'fish': { const t = Math.max(M.fishT(c), 0.05), N = M.fishN(t); return `第 ${F(t, 1)} 年   存量 ${r(N)} 千 t
再生 ${r(M.regrow(N))}   漁獲量 ${M.fishCatch(t)}   MSY ${M.MSY}`; }
      case 'mine': { const s = M.stripAt(c); return `${s.back > 0 ? "回填與復墾" : `第 ${s.k + 1} 條帶,共 ${M.STRIP.n} 條`}
礦石含金屬 ${F(100 * M.ORE.grade, 1)}%:每 t 金屬需要 ${M.rockPer(M.ORE.grade)} t 礦石`; }
      case 'urban': { const h = M.ghHead(c), w = M.table(M.GH.well, h); return `水井處的地下水位 ${F(w, 2)} m
鹹水在 ${r(M.iface(M.GH.well, h))} m 深   水井 ${M.GH.wellDepth} m:${M.wellSalty(h) ? 'salty' : 'fresh'}`; }
      case 'foot': return `足跡 ${M.FOOT.per} gha   生物承載力 ${M.FOOT.bio} gha/人
${F(M.EARTHS, 2)} 個地球   第 ${Math.floor(M.footDay(c)) + 1} 天,共 365 天`;
      case 'yield': return `再生 ${M.YLD.R}/年   收穫 ${r(M.harvest(c))}/年
存量 ${r(M.stock(c))}`;
      case 'runoff': return M.COVER.map(v => `${v.imp.padEnd(8)} 逕流 ${String(v.run).padStart(2)}%   入滲 ${v.shallow + v.deep}%`).join('\n');
      case 'ipm': { const d = Math.max(M.ipmT(c), 0.2); return `第 ${Math.round(d)} 天   蚜蟲 ${r(M.aphids(d))}/株
門檻 ${M.IPM.thr}   不防治:${r(M.aphidsFree(d))}`; }
      case 'terrace': return "順坡的作物行:土壤被帶走\n梯田:每一階都留住水";
      case 'aqua': return `水產養殖:佔水產動物產量的 ${pc(M.AQUA.share)}(${M.AQUA.year})`;
      case 'forest': { const m = Array.from({ length: M.STAND.n }, (_, i) => M.treeAge(i, c)).filter(a => a >= M.STAND.cutAt).length; return `${M.STAND.n} 棵樹,其中 ${m} 棵標記為要砍伐
地面上的燃料 ${pc(M.fuel(c))}`; }
    }
    return '';
  },
});
