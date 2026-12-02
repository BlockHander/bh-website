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
      case 'commons': { const n = M.cows(c); return `${n} 头牛   每头 ${F(M.perCow(n), 1)} L   共 ${r(M.total(n))} L
再多一头牛:牧民 ${F(M.gainToHerder(n), 1)} L,牧场 ${F(M.changeToAll(n), 1)} L`; }
      case 'clear': { const s = M.clearAt(c), up = M.cutSize(s) > 0.5; return `${M.N_TREES} 棵树中还立着 ${M.N_TREES - M.N_CUT + (up ? M.N_CUT : 0)} 棵
${s.rain > 0.05 ? "下雨:裸露的地块受到侵蚀" : up ? (s.u > 0.5 ? "地块正在重新生长" : "森林完好") : "地块已被清除"}`; }
      case 'green': { const y = M.grYear(c); return `${Math.round(y)} 年
世界谷物产量 ${F(M.yieldAt(y), 2)} t/ha`; }
      case 'till': return `施氮 ${M.FERT.applied} kg/ha
被吸收 ${M.N_UPTAKE}   淋失或被冲走 ${M.N_LOST}`;
      case 'irrig': return `损失:${M.IRRIG.map(m => `${m.name.toLowerCase()} ${pc(m.lost)}`).join('   ')}
农业用掉人类淡水的约 ${pc(M.AG_SHARE)}`;
      case 'pests': { const { g, t } = M.resAt(c), gg = t < 0.6 ? g : g + 1; return `第 ${gg} 代
抗性个体 ${F(100 * M.pGen(gg), 1)}%`; }
      case 'cafo': return `CAFO:${M.CAFO.n} 头动物,圈养,喂谷物和大豆
牧场:同样的 ${M.CAFO.n} 头,占用多得多的土地`;
      case 'graze': { const u = M.frac(c / M.GRAZE.run); return `不休养地放牧:草 ${pc(M.overGrass(u))}
轮牧:畜群在围场 ${M.padHerd(u) + 1},每个围场 ≥ 50%`; }
      case 'fish': { const t = Math.max(M.fishT(c), 0.05), N = M.fishN(t); return `${F(t, 1)} 年   存量 ${r(N)} 千吨
再生 ${r(M.regrow(N))}   捕捞 ${M.fishCatch(t)}   MSY ${M.MSY}`; }
      case 'mine': { const s = M.stripAt(c); return `${s.back > 0 ? "回填与复垦" : `第 ${s.k + 1} 条,共 ${M.STRIP.n} 条`}
矿石含金属 ${F(100 * M.ORE.grade, 1)}%:每吨金属需 ${M.rockPer(M.ORE.grade)} t 矿石`; }
      case 'urban': { const h = M.ghHead(c), w = M.table(M.GH.well, h); return `井处的地下水位 ${F(w, 2)} m
咸水在下方 ${r(M.iface(M.GH.well, h))} m   井 ${M.GH.wellDepth} m:${M.wellSalty(h) ? 'salty' : 'fresh'}`; }
      case 'foot': return `足迹 ${M.FOOT.per} gha   人均生物承载力 ${M.FOOT.bio} gha
${F(M.EARTHS, 2)} 个地球   第 ${Math.floor(M.footDay(c)) + 1} 天,共 365 天`;
      case 'yield': return `再生 ${M.YLD.R}/年   收获 ${r(M.harvest(c))}/年
存量 ${r(M.stock(c))}`;
      case 'runoff': return M.COVER.map(v => `${v.imp.padEnd(8)} 径流 ${String(v.run).padStart(2)}%   下渗 ${v.shallow + v.deep}%`).join('\n');
      case 'ipm': { const d = Math.max(M.ipmT(c), 0.2); return `第 ${Math.round(d)} 天   每株 ${r(M.aphids(d))} 只蚜虫
阈值 ${M.IPM.thr}   不防治:${r(M.aphidsFree(d))}`; }
      case 'terrace': return "顺坡垄作:土壤被带走\n梯田:每级台阶都留住水";
      case 'aqua': return `水产养殖:占水生动物产量的 ${pc(M.AQUA.share)}(${M.AQUA.year})`;
      case 'forest': { const m = Array.from({ length: M.STAND.n }, (_, i) => M.treeAge(i, c)).filter(a => a >= M.STAND.cutAt).length; return `${M.STAND.n} 棵树,${m} 棵标记待伐
地面可燃物 ${pc(M.fuel(c))}`; }
    }
    return '';
  },
});
