// Chapter 1: chemistry of life, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, LIVE } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment (reduced motion): every scene mid-way through something it shows
  state: (clock, reduced) => ({ c: reduced ? 47 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'water': return `ikatan hidrogen yang tampil  ${LIVE.hb}
molekul  ${M.WATER.n}`;
      case 'cap': return M.CAP.radii.map(r => `r ${r} mm   kenaikan ${f1(M.capHeight(r) * M.capRise(c))} mm`).join('\n');
      case 'heat': { const t = M.heatTime(c); return `t ${Math.round(t)} s   kalor masuk ${Math.round(M.HEAT.P * t)} J masing-masing
air ${f1(M.temp(M.HEAT.cWater, t))} °C   etanol ${f1(M.temp(M.HEAT.cEthanol, t))} °C`; }
      case 'elem': { const C = M.CLASSES[M.elemClass(c)]; return `${C.name.toLowerCase()}\n${C.els.join('  ')}${C.note ? `   (${C.note})` : ''}`; }
      case 'poly': { const j = M.polyJoined(c); return `${M.polyBuilding(c) ? "sintesis dehidrasi" : 'hydrolysis'}
monomer dalam rantai ${j + 1}   ikatan ${j}   air keluar ${j}`; }
      case 'carb': return `linear   ${LIVE.lin} gula, 1 ujung
bercabang ${LIVE.br} gula, ${LIVE.ends} ujung`;
      case 'fat': return `jenuh: 0 C=C, tersusun rapat, padat
tak jenuh: masing-masing 1 C=C, menekuk, cair`;
      case 'strand': return `nukleotida yang ditambahkan  ${M.strandCycle(c)}
memanjang 5′ → 3′`;
      case 'helix': { const s = M.HELIX.seq; return `${s.length} pasangan basa   ${f1(M.gcPercent(s))}% G–C
ikatan hidrogen ${M.hbTotal(s)}`; }
      case 'peptide': return `asam amino yang ditambahkan  ${M.peptideCycle(c)}
ujung N → ujung C`;
      case 'fold': { const [a, b] = M.foldAt(c); return a === b ? `${M.FOLD.names[a]} structure` : b === 0 ? 'denaturing' : `${M.FOLD.names[a]} → ${M.FOLD.names[b]}`; }
    }
    return '';
  },
});
