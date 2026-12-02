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
      case 'water': return `ligações de hidrogênio em vista  ${LIVE.hb}
moléculas  ${M.WATER.n}`;
      case 'cap': return M.CAP.radii.map(r => `r ${r} mm   subida ${f1(M.capHeight(r) * M.capRise(c))} mm`).join('\n');
      case 'heat': { const t = M.heatTime(c); return `t ${Math.round(t)} s   calor fornecido ${Math.round(M.HEAT.P * t)} J cada
água ${f1(M.temp(M.HEAT.cWater, t))} °C   etanol ${f1(M.temp(M.HEAT.cEthanol, t))} °C`; }
      case 'elem': { const C = M.CLASSES[M.elemClass(c)]; return `${C.name.toLowerCase()}\n${C.els.join('  ')}${C.note ? `   (${C.note})` : ''}`; }
      case 'poly': { const j = M.polyJoined(c); return `${M.polyBuilding(c) ? "síntese por desidratação" : 'hydrolysis'}
monômeros na cadeia ${j + 1}   ligações ${j}   água liberada ${j}`; }
      case 'carb': return `linear   ${LIVE.lin} açúcares, 1 extremidade
ramificada ${LIVE.br} açúcares, ${LIVE.ends} extremidades`;
      case 'fat': return `saturadas: 0 C=C, se empacotam, sólida
insaturadas: 1 C=C cada, dobradas, líquida`;
      case 'strand': return `nucleotídeos adicionados  ${M.strandCycle(c)}
crescendo 5′ → 3′`;
      case 'helix': { const s = M.HELIX.seq; return `${s.length} pares de bases   ${f1(M.gcPercent(s))}% G–C
ligações de hidrogênio ${M.hbTotal(s)}`; }
      case 'peptide': return `aminoácidos adicionados  ${M.peptideCycle(c)}
extremidade N → extremidade C`;
      case 'fold': { const [a, b] = M.foldAt(c); return a === b ? `${M.FOLD.names[a]} structure` : b === 0 ? 'denaturing' : `${M.FOLD.names[a]} → ${M.FOLD.names[b]}`; }
    }
    return '';
  },
});
