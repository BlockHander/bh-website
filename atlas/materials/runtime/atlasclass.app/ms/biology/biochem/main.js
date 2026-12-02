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
      case 'water': return `ikatan hidrogen dalam paparan  ${LIVE.hb}
molekul  ${M.WATER.n}`;
      case 'cap': return M.CAP.radii.map(r => `r ${r} mm   naik ${f1(M.capHeight(r) * M.capRise(c))} mm`).join('\n');
      case 'heat': { const t = M.heatTime(c); return `t ${Math.round(t)} s   haba masuk ${Math.round(M.HEAT.P * t)} J setiap satu
air ${f1(M.temp(M.HEAT.cWater, t))} °C   etanol ${f1(M.temp(M.HEAT.cEthanol, t))} °C`; }
      case 'elem': { const C = M.CLASSES[M.elemClass(c)]; return `${C.name.toLowerCase()}\n${C.els.join('  ')}${C.note ? `   (${C.note})` : ''}`; }
      case 'poly': { const j = M.polyJoined(c); return `${M.polyBuilding(c) ? "sintesis dehidrasi" : 'hydrolysis'}
monomer dalam rantai ${j + 1}   ikatan ${j}   air keluar ${j}`; }
      case 'carb': return `lurus   ${LIVE.lin} gula, 1 hujung
bercabang ${LIVE.br} gula, ${LIVE.ends} hujung`;
      case 'fat': return `tepu: 0 C=C, tersusun padat, pepejal
tak tepu: 1 C=C setiap satu, berkekusut, cecair`;
      case 'strand': return `nukleotida ditambah  ${M.strandCycle(c)}
memanjang 5′ → 3′`;
      case 'helix': { const s = M.HELIX.seq; return `${s.length} pasangan bes   ${f1(M.gcPercent(s))}% G–C
ikatan hidrogen ${M.hbTotal(s)}`; }
      case 'peptide': return `asid amino ditambah  ${M.peptideCycle(c)}
terminal-N → terminal-C`;
      case 'fold': { const [a, b] = M.foldAt(c); return a === b ? `${M.FOLD.names[a]} structure` : b === 0 ? 'denaturing' : `${M.FOLD.names[a]} → ${M.FOLD.names[b]}`; }
    }
    return '';
  },
});
