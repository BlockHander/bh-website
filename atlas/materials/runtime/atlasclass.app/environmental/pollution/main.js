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
      case 'sources': return 'point source: one pipe\nnonpoint source: the whole field edge';
      case 'sag': { const x = M.sagX(c); return `${x < 0 ? `${F(-x, 0)} km above` : `${F(x, 0)} km below`} the outfall\nDO ${F(M.DO(x))} mg/L   BOD ${F(M.bod(x))} mg/L`; }
      case 'endo': { const b = M.boundNow(c); return `receptors bound: hormone ${b.hormone}, mimic ${b.mimic}\nboth switch the response on`; }
      case 'wet': { const w = M.waveAt(c); return `${w.d < 0 ? `${Math.round(-w.d)} m from the forest` : `${Math.round(Math.min(w.d, M.WAVE.belt))} m into the forest`}\nwave height ${F(w.H, 2)} m (${pct(w.H / M.WAVE.H0)} of ${F(M.WAVE.H0, 1)} m)`; }
      case 'eutro': { const u = M.eutroU(c), d = M.bottomDO(u); return `bottom water O₂ ${F(d)} mg/L${d < M.EUTRO.hypoxic ? ', hypoxic' : ''}\nbloom ${pct(M.bloom(u))}   nutrients ${pct(M.nutrients(u))}`; }
      case 'thermal': { const t = M.thermT(c); return `water ${F(t)} °C\nholds at most ${F(M.doSat(t))} mg/L O₂`; }
      case 'pops': return 'evaporate where warm, condense where cold\nthey end up in the Arctic';
      case 'biomag': return M.CHAIN.map((v, i) => `${v.name.toLowerCase().padEnd(18)} ${String(+M.ppm(i).toPrecision(2)).padStart(5)} ppm`).reverse().join('\n');
      case 'landfill': return 'leachate down to the pipes (blue)\nmethane up to the wells (red)';
      case 'msw': return `US 2018: ${M.MSW_TOTAL} million tons\n${F(M.LB_PER_DAY)} lb per person per day`;
      case 'sewage': return `BOD ${M.STAGES.slice(0, 4).map(s => s.bod).join(' → ')} mg/L\nremoved ${pct((M.RAW_BOD - M.STAGES[3].bod) / M.RAW_BOD)}`;
      case 'ld50': { const u = M.testU(c); return `deaths ${M.TEST.deaths.map(k => M.deadNow(k, u)).join(', ')} of ${M.TEST.n}\nLD50 ${M.LD50_TEST} mg/kg`; }
      case 'dose': { const d = 10 ** M.doseLog(c); return `dose ${+d.toPrecision(2)} mg/kg\neffect ${pct(M.resp(d, M.DR.ED50))}   dead ${pct(M.resp(d, M.DR.LD50))}`; }
      case 'health': return 'inhaled · ingested · through the skin';
      case 'vector': { const v = M.infection(M.vecU(c)); return `person A ${v.a > 0.5 ? 'infected' : 'not infected'}   person B ${v.b > 0.5 ? 'infected' : 'not infected'}\nmosquito ${v.load > 0.5 ? 'carrying parasites' : 'not carrying'}`; }
    }
    return '';
  },
});
