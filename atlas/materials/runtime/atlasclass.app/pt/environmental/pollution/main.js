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
      case 'sources': return "fonte pontual: um cano\nfonte difusa: toda a borda do campo";
      case 'sag': { const x = M.sagX(c); return `${x < 0 ? `${F(-x, 0)} km a montante` : `${F(x, 0)} km a jusante`} o despejo
OD ${F(M.DO(x))} mg/L   DBO ${F(M.bod(x))} mg/L`; }
      case 'endo': { const b = M.boundNow(c); return `receptores ocupados: hormônio ${b.hormone}, imitador ${b.mimic}
ambos ativam a resposta`; }
      case 'wet': { const w = M.waveAt(c); return `${w.d < 0 ? `${Math.round(-w.d)} m da floresta` : `${Math.round(Math.min(w.d, M.WAVE.belt))} m para dentro da floresta`}
altura da onda ${F(w.H, 2)} m (${pct(w.H / M.WAVE.H0)} de ${F(M.WAVE.H0, 1)} m)`; }
      case 'eutro': { const u = M.eutroU(c), d = M.bottomDO(u); return `O₂ na água do fundo ${F(d)} mg/L${d < M.EUTRO.hypoxic ? ", hipóxica" : ''}
floração ${pct(M.bloom(u))}   nutrientes ${pct(M.nutrients(u))}`; }
      case 'thermal': { const t = M.thermT(c); return `água a ${F(t)} °C
retém no máximo ${F(M.doSat(t))} mg/L de O₂`; }
      case 'pops': return "evaporam onde faz calor, condensam onde faz frio\nacabam no Ártico";
      case 'biomag': return M.CHAIN.map((v, i) => `${v.name.toLowerCase().padEnd(18)} ${String(+M.ppm(i).toPrecision(2)).padStart(5)} ppm`).reverse().join('\n');
      case 'landfill': return "chorume descendo até os canos (azul)\nmetano subindo até os poços (vermelho)";
      case 'msw': return `EUA 2018: ${M.MSW_TOTAL} milhões de toneladas
${F(M.LB_PER_DAY)} lb por pessoa por dia`;
      case 'sewage': return `DBO ${M.STAGES.slice(0, 4).map(s => s.bod).join(' → ')} mg/L
removida ${pct((M.RAW_BOD - M.STAGES[3].bod) / M.RAW_BOD)}`;
      case 'ld50': { const u = M.testU(c); return `mortes ${M.TEST.deaths.map(k => M.deadNow(k, u)).join(', ')} de ${M.TEST.n}
DL50 ${M.LD50_TEST} mg/kg`; }
      case 'dose': { const d = 10 ** M.doseLog(c); return `dose ${+d.toPrecision(2)} mg/kg
efeito ${pct(M.resp(d, M.DR.ED50))}   mortos ${pct(M.resp(d, M.DR.LD50))}`; }
      case 'health': return "inalado · ingerido · pela pele";
      case 'vector': { const v = M.infection(M.vecU(c)); return `pessoa A ${v.a > 0.5 ? 'infected' : "não infectada"}   pessoa B ${v.b > 0.5 ? 'infected' : "não infectada"}
mosquito ${v.load > 0.5 ? "portando parasitas" : "sem parasitas"}`; }
    }
    return '';
  },
});
