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
      case 'sources': return "점오염원: 배출관 하나\n비점오염원: 밭 가장자리 전체";
      case 'sag': { const x = M.sagX(c); return `${x < 0 ? `상류 ${F(-x, 0)} km` : `하류 ${F(x, 0)} km`} 배출구
DO ${F(M.DO(x))} mg/L   BOD ${F(M.bod(x))} mg/L`; }
      case 'endo': { const b = M.boundNow(c); return `결합한 수용체: 호르몬 ${b.hormone}, 모방 물질 ${b.mimic}
둘 다 반응을 켠다`; }
      case 'wet': { const w = M.waveAt(c); return `${w.d < 0 ? `숲에서 ${Math.round(-w.d)} m` : `숲 안으로 ${Math.round(Math.min(w.d, M.WAVE.belt))} m`}
파고 ${F(w.H, 2)} m (${F(M.WAVE.H0, 1)} m 중 ${pct(w.H / M.WAVE.H0)})`; }
      case 'eutro': { const u = M.eutroU(c), d = M.bottomDO(u); return `바닥층 O₂ ${F(d)} mg/L${d < M.EUTRO.hypoxic ? ", 저산소" : ''}
녹조 ${pct(M.bloom(u))}   영양소 ${pct(M.nutrients(u))}`; }
      case 'thermal': { const t = M.thermT(c); return `물 ${F(t)} °C
최대 ${F(M.doSat(t))} mg/L의 O₂를 녹인다`; }
      case 'pops': return "따뜻한 곳에서 증발하고 차가운 곳에서 응결한다\n결국 북극에 이른다";
      case 'biomag': return M.CHAIN.map((v, i) => `${v.name.toLowerCase().padEnd(18)} ${String(+M.ppm(i).toPrecision(2)).padStart(5)} ppm`).reverse().join('\n');
      case 'landfill': return "침출수가 배관으로 내려간다(파랑)\n메테인이 우물로 올라간다(빨강)";
      case 'msw': return `미국 2018년: ${M.MSW_TOTAL}백만 톤
1인당 하루 ${F(M.LB_PER_DAY)} lb`;
      case 'sewage': return `BOD ${M.STAGES.slice(0, 4).map(s => s.bod).join(' → ')} mg/L
제거 ${pct((M.RAW_BOD - M.STAGES[3].bod) / M.RAW_BOD)}`;
      case 'ld50': { const u = M.testU(c); return `${M.TEST.n}마리 중 ${M.TEST.deaths.map(k => M.deadNow(k, u)).join(', ')}마리 사망
LD50 ${M.LD50_TEST} mg/kg`; }
      case 'dose': { const d = 10 ** M.doseLog(c); return `용량 ${+d.toPrecision(2)} mg/kg
효과 ${pct(M.resp(d, M.DR.ED50))}   사망 ${pct(M.resp(d, M.DR.LD50))}`; }
      case 'health': return "흡입 · 섭취 · 피부 접촉";
      case 'vector': { const v = M.infection(M.vecU(c)); return `사람 A ${v.a > 0.5 ? 'infected' : "감염되지 않음"}   사람 B ${v.b > 0.5 ? 'infected' : "감염되지 않음"}
모기 ${v.load > 0.5 ? "기생충을 보유함" : "보유하지 않음"}`; }
    }
    return '';
  },
});
