// Chapter 8: aquatic and terrestrial pollution, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${Math.round(100 * x)}%`;

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // still frames: the plume mid-river, the oxygen low, both receptor kinds bound, the wave in the forest, the bloom
  // dying, …; one clock for every scene, so pick a moment that reads in most
  state: (clock, reduced) => ({ c: reduced ? 6.6 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'sources': return "点源:一根管道\n非点源:整个田地边缘";
      case 'sag': { const x = M.sagX(c); return `${x < 0 ? `上游 ${F(-x, 0)} km` : `下游 ${F(x, 0)} km`}排放口
DO ${F(M.DO(x))} mg/L   BOD ${F(M.bod(x))} mg/L`; }
      case 'endo': { const b = M.boundNow(c); return `已结合的受体:激素 ${b.hormone},模拟物 ${b.mimic}
两者都会开启反应`; }
      case 'wet': { const w = M.waveAt(c); return `${w.d < 0 ? `距森林 ${Math.round(-w.d)} m` : `进入森林 ${Math.round(Math.min(w.d, M.WAVE.belt))} m`}
浪高 ${F(w.H, 2)} m(${F(M.WAVE.H0, 1)} m 中的 ${pct(w.H / M.WAVE.H0)})`; }
      case 'eutro': { const u = M.eutroU(c), d = M.bottomDO(u); return `底层水 O₂ ${F(d)} mg/L${d < M.EUTRO.hypoxic ? ",缺氧" : ''}
藻华 ${pct(M.bloom(u))}   养分 ${pct(M.nutrients(u))}`; }
      case 'thermal': { const t = M.thermT(c); return `水温 ${F(t)} °C
最多溶解 ${F(M.doSat(t))} mg/L O₂`; }
      case 'pops': return "在温暖处蒸发,在寒冷处凝结\n它们最终到达北极";
      case 'biomag': return M.CHAIN.map((v, i) => `${v.name.toLowerCase().padEnd(18)} ${String(+M.ppm(i).toPrecision(2)).padStart(5)} ppm`).reverse().join('\n');
      case 'landfill': return "渗滤液流向下方的管道(蓝色)\n甲烷上升到井口(红色)";
      case 'msw': return `美国 2018 年:${M.MSW_TOTAL} 百万吨
每人每天 ${F(M.LB_PER_DAY)} lb`;
      case 'sewage': return `BOD ${M.STAGES.slice(0, 4).map(s => s.bod).join(' → ')} mg/L
去除 ${pct((M.RAW_BOD - M.STAGES[3].bod) / M.RAW_BOD)}`;
      case 'ld50': { const u = M.testU(c); return `死亡 ${M.TEST.n} 中的 ${M.TEST.deaths.map(k => M.deadNow(k, u)).join(', ')}
LD50 ${M.LD50_TEST} mg/kg`; }
      case 'dose': { const d = 10 ** M.doseLog(c); return `剂量 ${+d.toPrecision(2)} mg/kg
效应 ${pct(M.resp(d, M.DR.ED50))}   死亡 ${pct(M.resp(d, M.DR.LD50))}`; }
      case 'health': return "吸入 · 摄入 · 经皮肤";
      case 'vector': { const v = M.infection(M.vecU(c)); return `甲 ${v.a > 0.5 ? 'infected' : "未感染"}   乙 ${v.b > 0.5 ? 'infected' : "未感染"}
蚊子 ${v.load > 0.5 ? "携带寄生虫" : "不携带"}`; }
    }
    return '';
  },
});
