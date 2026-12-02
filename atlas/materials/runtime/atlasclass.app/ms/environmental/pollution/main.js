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
      case 'sources': return "sumber titik: satu paip\nsumber bukan titik: seluruh tepi ladang";
      case 'sag': { const x = M.sagX(c); return `${x < 0 ? `${F(-x, 0)} km di hulu` : `${F(x, 0)} km di hilir`} saluran keluar
DO ${F(M.DO(x))} mg/L   BOD ${F(M.bod(x))} mg/L`; }
      case 'endo': { const b = M.boundNow(c); return `reseptor terikat: hormon ${b.hormone}, tiruan ${b.mimic}
kedua-duanya menghidupkan tindak balas`; }
      case 'wet': { const w = M.waveAt(c); return `${w.d < 0 ? `${Math.round(-w.d)} m dari hutan` : `${Math.round(Math.min(w.d, M.WAVE.belt))} m ke dalam hutan`}
ketinggian gelombang ${F(w.H, 2)} m (${pct(w.H / M.WAVE.H0)} daripada ${F(M.WAVE.H0, 1)} m)`; }
      case 'eutro': { const u = M.eutroU(c), d = M.bottomDO(u); return `O₂ air dasar ${F(d)} mg/L${d < M.EUTRO.hypoxic ? ", hipoksia" : ''}
pertumbuhan alga ${pct(M.bloom(u))}   nutrien ${pct(M.nutrients(u))}`; }
      case 'thermal': { const t = M.thermT(c); return `air ${F(t)} °C
menyimpan paling banyak ${F(M.doSat(t))} mg/L O₂`; }
      case 'pops': return "menyejat di tempat panas, memeruap di tempat sejuk\nia berakhir di Artik";
      case 'biomag': return M.CHAIN.map((v, i) => `${v.name.toLowerCase().padEnd(18)} ${String(+M.ppm(i).toPrecision(2)).padStart(5)} ppm`).reverse().join('\n');
      case 'landfill': return "lindi ke bawah menuju paip (biru)\nmetana ke atas menuju telaga (merah)";
      case 'msw': return `A.S. 2018: ${M.MSW_TOTAL} juta tan
${F(M.LB_PER_DAY)} lb seorang sehari`;
      case 'sewage': return `BOD ${M.STAGES.slice(0, 4).map(s => s.bod).join(' → ')} mg/L
disingkirkan ${pct((M.RAW_BOD - M.STAGES[3].bod) / M.RAW_BOD)}`;
      case 'ld50': { const u = M.testU(c); return `kematian ${M.TEST.deaths.map(k => M.deadNow(k, u)).join(', ')} daripada ${M.TEST.n}
LD50 ${M.LD50_TEST} mg/kg`; }
      case 'dose': { const d = 10 ** M.doseLog(c); return `dos ${+d.toPrecision(2)} mg/kg
kesan ${pct(M.resp(d, M.DR.ED50))}   mati ${pct(M.resp(d, M.DR.LD50))}`; }
      case 'health': return "disedut · ditelan · melalui kulit";
      case 'vector': { const v = M.infection(M.vecU(c)); return `orang A ${v.a > 0.5 ? 'infected' : "tidak dijangkiti"}   orang B ${v.b > 0.5 ? 'infected' : "tidak dijangkiti"}
nyamuk ${v.load > 0.5 ? "membawa parasit" : "tidak membawa"}`; }
    }
    return '';
  },
});
