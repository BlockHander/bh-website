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
      case 'sources': return "點源：一根管子\n非點源：整個田地邊緣";
      case 'sag': { const x = M.sagX(c); return `${x < 0 ? `上游 ${F(-x, 0)} km` : `下游 ${F(x, 0)} km`}排放口
DO ${F(M.DO(x))} mg/L   BOD ${F(M.bod(x))} mg/L`; }
      case 'endo': { const b = M.boundNow(c); return `受體結合：荷爾蒙 ${b.hormone}，模擬物 ${b.mimic}
兩者都會開啟反應`; }
      case 'wet': { const w = M.waveAt(c); return `${w.d < 0 ? `距森林 ${Math.round(-w.d)} m` : `進入森林 ${Math.round(Math.min(w.d, M.WAVE.belt))} m`}
浪高 ${F(w.H, 2)} m（${F(M.WAVE.H0, 1)} m 中的 ${pct(w.H / M.WAVE.H0)}）`; }
      case 'eutro': { const u = M.eutroU(c), d = M.bottomDO(u); return `底層水 O₂ ${F(d)} mg/L${d < M.EUTRO.hypoxic ? "，缺氧" : ''}
藻華 ${pct(M.bloom(u))}   養分 ${pct(M.nutrients(u))}`; }
      case 'thermal': { const t = M.thermT(c); return `水溫 ${F(t)} °C
最多能容納 ${F(M.doSat(t))} mg/L O₂`; }
      case 'pops': return "在溫暖處蒸發，在寒冷處凝結\n它們最終來到北極";
      case 'biomag': return M.CHAIN.map((v, i) => `${v.name.toLowerCase().padEnd(18)} ${String(+M.ppm(i).toPrecision(2)).padStart(5)} ppm`).reverse().join('\n');
      case 'landfill': return "滲濾液向下流到管道（藍色）\n甲烷向上到達抽氣井（紅色）";
      case 'msw': return `美國 2018：${M.MSW_TOTAL} 百萬噸
每人每天 ${F(M.LB_PER_DAY)} 磅`;
      case 'sewage': return `BOD ${M.STAGES.slice(0, 4).map(s => s.bod).join(' → ')} mg/L
去除 ${pct((M.RAW_BOD - M.STAGES[3].bod) / M.RAW_BOD)}`;
      case 'ld50': { const u = M.testU(c); return `死亡 ${M.TEST.deaths.map(k => M.deadNow(k, u)).join(', ')}／${M.TEST.n}
LD50 ${M.LD50_TEST} mg/kg`; }
      case 'dose': { const d = 10 ** M.doseLog(c); return `劑量 ${+d.toPrecision(2)} mg/kg
效應 ${pct(M.resp(d, M.DR.ED50))}   死亡 ${pct(M.resp(d, M.DR.LD50))}`; }
      case 'health': return "吸入 · 食入 · 經皮膚";
      case 'vector': { const v = M.infection(M.vecU(c)); return `甲 ${v.a > 0.5 ? 'infected' : "未感染"}   乙 ${v.b > 0.5 ? 'infected' : "未感染"}
蚊子 ${v.load > 0.5 ? "帶有寄生蟲" : "未帶有"}`; }
    }
    return '';
  },
});
