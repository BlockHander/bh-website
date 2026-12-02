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
      case 'water': return `hydrogen bonds in view  ${LIVE.hb}\nmolecules  ${M.WATER.n}`;
      case 'cap': return M.CAP.radii.map(r => `r ${r} mm   rise ${f1(M.capHeight(r) * M.capRise(c))} mm`).join('\n');
      case 'heat': { const t = M.heatTime(c); return `t ${Math.round(t)} s   heat in ${Math.round(M.HEAT.P * t)} J each\nwater ${f1(M.temp(M.HEAT.cWater, t))} °C   ethanol ${f1(M.temp(M.HEAT.cEthanol, t))} °C`; }
      case 'elem': { const C = M.CLASSES[M.elemClass(c)]; return `${C.name.toLowerCase()}\n${C.els.join('  ')}${C.note ? `   (${C.note})` : ''}`; }
      case 'poly': { const j = M.polyJoined(c); return `${M.polyBuilding(c) ? 'dehydration synthesis' : 'hydrolysis'}\nmonomers in chain ${j + 1}   bonds ${j}   water out ${j}`; }
      case 'carb': return `linear   ${LIVE.lin} sugars, 1 end\nbranched ${LIVE.br} sugars, ${LIVE.ends} ends`;
      case 'fat': return `saturated: 0 C=C, packs, solid\nunsaturated: 1 C=C each, kinked, liquid`;
      case 'strand': return `nucleotides added  ${M.strandCycle(c)}\ngrowing 5′ → 3′`;
      case 'helix': { const s = M.HELIX.seq; return `${s.length} base pairs   ${f1(M.gcPercent(s))}% G–C\nhydrogen bonds ${M.hbTotal(s)}`; }
      case 'peptide': return `amino acids added  ${M.peptideCycle(c)}\nN-terminus → C-terminus`;
      case 'fold': { const [a, b] = M.foldAt(c); return a === b ? `${M.FOLD.names[a]} structure` : b === 0 ? 'denaturing' : `${M.FOLD.names[a]} → ${M.FOLD.names[b]}`; }
    }
    return '';
  },
});
