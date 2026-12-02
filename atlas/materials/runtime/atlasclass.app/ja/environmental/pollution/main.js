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
      case 'sources': return "点源：1本の排水管\n非点源：畑の縁全体";
      case 'sag': { const x = M.sagX(c); return `${x < 0 ? `${F(-x, 0)} km 上流` : `${F(x, 0)} km 下流`} 放流口
DO ${F(M.DO(x))} mg/L   BOD ${F(M.bod(x))} mg/L`; }
      case 'endo': { const b = M.boundNow(c); return `結合した受容体：ホルモン ${b.hormone}、模倣物質 ${b.mimic}
どちらも応答を引き起こす`; }
      case 'wet': { const w = M.waveAt(c); return `${w.d < 0 ? `森林から ${Math.round(-w.d)} m` : `森林の中へ ${Math.round(Math.min(w.d, M.WAVE.belt))} m`}
波の高さ ${F(w.H, 2)} m（${F(M.WAVE.H0, 1)} m のうち ${pct(w.H / M.WAVE.H0)}）`; }
      case 'eutro': { const u = M.eutroU(c), d = M.bottomDO(u); return `底層水の O₂ ${F(d)} mg/L${d < M.EUTRO.hypoxic ? "、貧酸素" : ''}
大発生 ${pct(M.bloom(u))}   栄養塩 ${pct(M.nutrients(u))}`; }
      case 'thermal': { const t = M.thermT(c); return `水温 ${F(t)} °C
溶けられる O₂ は最大 ${F(M.doSat(t))} mg/L`; }
      case 'pops': return "暖かいところで蒸発し、冷たいところで凝結する\n最後は北極にたどり着く";
      case 'biomag': return M.CHAIN.map((v, i) => `${v.name.toLowerCase().padEnd(18)} ${String(+M.ppm(i).toPrecision(2)).padStart(5)} ppm`).reverse().join('\n');
      case 'landfill': return "浸出水は下の管へ（青）\nメタンは上の井戸へ（赤）";
      case 'msw': return `アメリカ 2018 年：${M.MSW_TOTAL} 百万トン
1人1日あたり ${F(M.LB_PER_DAY)} ポンド`;
      case 'sewage': return `BOD ${M.STAGES.slice(0, 4).map(s => s.bod).join(' → ')} mg/L
除去 ${pct((M.RAW_BOD - M.STAGES[3].bod) / M.RAW_BOD)}`;
      case 'ld50': { const u = M.testU(c); return `死亡 ${M.TEST.n} のうち ${M.TEST.deaths.map(k => M.deadNow(k, u)).join(', ')}
LD50 ${M.LD50_TEST} mg/kg`; }
      case 'dose': { const d = 10 ** M.doseLog(c); return `用量 ${+d.toPrecision(2)} mg/kg
影響 ${pct(M.resp(d, M.DR.ED50))}   死亡 ${pct(M.resp(d, M.DR.LD50))}`; }
      case 'health': return "吸入 · 経口 · 皮膚から";
      case 'vector': { const v = M.infection(M.vecU(c)); return `人 A ${v.a > 0.5 ? 'infected' : "感染していない"}   人 B ${v.b > 0.5 ? 'infected' : "感染していない"}
蚊 ${v.load > 0.5 ? "寄生虫を保有している" : "保有していない"}`; }
    }
    return '';
  },
});
