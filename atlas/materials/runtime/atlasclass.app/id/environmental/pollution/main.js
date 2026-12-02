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
      case 'sources': return "sumber titik: satu pipa\nsumber nonpoint: seluruh tepi ladang";
      case 'sag': { const x = M.sagX(c); return `${x < 0 ? `${F(-x, 0)} km di hulu` : `${F(x, 0)} km di hilir`} saluran pembuangan
DO ${F(M.DO(x))} mg/L   BOD ${F(M.bod(x))} mg/L`; }
      case 'endo': { const b = M.boundNow(c); return `reseptor terikat: hormon ${b.hormone}, tiruan ${b.mimic}
keduanya mengaktifkan respons`; }
      case 'wet': { const w = M.waveAt(c); return `${w.d < 0 ? `${Math.round(-w.d)} m dari hutan` : `${Math.round(Math.min(w.d, M.WAVE.belt))} m ke dalam hutan`}
tinggi gelombang ${F(w.H, 2)} m (${pct(w.H / M.WAVE.H0)} dari ${F(M.WAVE.H0, 1)} m)`; }
      case 'eutro': { const u = M.eutroU(c), d = M.bottomDO(u); return `O₂ air dasar ${F(d)} mg/L${d < M.EUTRO.hypoxic ? ", hipoksia" : ''}
ledakan alga ${pct(M.bloom(u))}   nutrien ${pct(M.nutrients(u))}`; }
      case 'thermal': { const t = M.thermT(c); return `air ${F(t)} °C
menahan paling banyak ${F(M.doSat(t))} mg/L O₂`; }
      case 'pops': return "menguap di tempat hangat, mengembun di tempat dingin\nmereka berakhir di Arktik";
      case 'biomag': return M.CHAIN.map((v, i) => `${v.name.toLowerCase().padEnd(18)} ${String(+M.ppm(i).toPrecision(2)).padStart(5)} ppm`).reverse().join('\n');
      case 'landfill': return "lindi turun ke pipa (biru)\nmetana naik ke sumur (merah)";
      case 'msw': return `AS 2018: ${M.MSW_TOTAL} juta ton
${F(M.LB_PER_DAY)} lb per orang per hari`;
      case 'sewage': return `BOD ${M.STAGES.slice(0, 4).map(s => s.bod).join(' → ')} mg/L
disingkirkan ${pct((M.RAW_BOD - M.STAGES[3].bod) / M.RAW_BOD)}`;
      case 'ld50': { const u = M.testU(c); return `kematian ${M.TEST.deaths.map(k => M.deadNow(k, u)).join(', ')} dari ${M.TEST.n}
LD50 ${M.LD50_TEST} mg/kg`; }
      case 'dose': { const d = 10 ** M.doseLog(c); return `dosis ${+d.toPrecision(2)} mg/kg
efek ${pct(M.resp(d, M.DR.ED50))}   mati ${pct(M.resp(d, M.DR.LD50))}`; }
      case 'health': return "dihirup · tertelan · melalui kulit";
      case 'vector': { const v = M.infection(M.vecU(c)); return `orang A ${v.a > 0.5 ? 'infected' : "tidak terinfeksi"}   orang B ${v.b > 0.5 ? 'infected' : "tidak terinfeksi"}
nyamuk ${v.load > 0.5 ? "membawa parasit" : "tidak membawa"}`; }
    }
    return '';
  },
});
