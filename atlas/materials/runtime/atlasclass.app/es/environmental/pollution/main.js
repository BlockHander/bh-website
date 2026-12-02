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
      case 'sources': return "fuente puntual: una tubería\nfuente no puntual: todo el borde del campo";
      case 'sag': { const x = M.sagX(c); return `${x < 0 ? `${F(-x, 0)} km antes` : `${F(x, 0)} km después`} la descarga
OD ${F(M.DO(x))} mg/L   DBO ${F(M.bod(x))} mg/L`; }
      case 'endo': { const b = M.boundNow(c); return `receptores ocupados: hormona ${b.hormone}, imitador ${b.mimic}
ambos activan la respuesta`; }
      case 'wet': { const w = M.waveAt(c); return `${w.d < 0 ? `${Math.round(-w.d)} m del bosque` : `${Math.round(Math.min(w.d, M.WAVE.belt))} m dentro del bosque`}
altura de la ola ${F(w.H, 2)} m (${pct(w.H / M.WAVE.H0)} de ${F(M.WAVE.H0, 1)} m)`; }
      case 'eutro': { const u = M.eutroU(c), d = M.bottomDO(u); return `O₂ del agua del fondo ${F(d)} mg/L${d < M.EUTRO.hypoxic ? ", hipóxica" : ''}
floración ${pct(M.bloom(u))}   nutrientes ${pct(M.nutrients(u))}`; }
      case 'thermal': { const t = M.thermT(c); return `agua a ${F(t)} °C
retiene como máximo ${F(M.doSat(t))} mg/L de O₂`; }
      case 'pops': return "se evaporan donde hace calor, se condensan donde hace frío\nterminan en el Ártico";
      case 'biomag': return M.CHAIN.map((v, i) => `${v.name.toLowerCase().padEnd(18)} ${String(+M.ppm(i).toPrecision(2)).padStart(5)} ppm`).reverse().join('\n');
      case 'landfill': return "lixiviado hacia las tuberías (azul)\nmetano hacia los pozos (rojo)";
      case 'msw': return `EE. UU. 2018: ${M.MSW_TOTAL} millones de toneladas
${F(M.LB_PER_DAY)} lb por persona por día`;
      case 'sewage': return `DBO ${M.STAGES.slice(0, 4).map(s => s.bod).join(' → ')} mg/L
eliminada ${pct((M.RAW_BOD - M.STAGES[3].bod) / M.RAW_BOD)}`;
      case 'ld50': { const u = M.testU(c); return `muertes ${M.TEST.deaths.map(k => M.deadNow(k, u)).join(', ')} de ${M.TEST.n}
DL50 ${M.LD50_TEST} mg/kg`; }
      case 'dose': { const d = 10 ** M.doseLog(c); return `dosis ${+d.toPrecision(2)} mg/kg
efecto ${pct(M.resp(d, M.DR.ED50))}   muertos ${pct(M.resp(d, M.DR.LD50))}`; }
      case 'health': return "inhalado · ingerido · a través de la piel";
      case 'vector': { const v = M.infection(M.vecU(c)); return `persona A ${v.a > 0.5 ? 'infected' : "no infectado"}   persona B ${v.b > 0.5 ? 'infected' : "no infectado"}
mosquito ${v.load > 0.5 ? "portador de parásitos" : "no portador"}`; }
    }
    return '';
  },
});
