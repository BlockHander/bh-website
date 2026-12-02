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
      case 'water': return `puentes de hidrógeno en pantalla  ${LIVE.hb}
moléculas  ${M.WATER.n}`;
      case 'cap': return M.CAP.radii.map(r => `r ${r} mm   ascenso ${f1(M.capHeight(r) * M.capRise(c))} mm`).join('\n');
      case 'heat': { const t = M.heatTime(c); return `t ${Math.round(t)} s   calor suministrado ${Math.round(M.HEAT.P * t)} J a cada uno
agua ${f1(M.temp(M.HEAT.cWater, t))} °C   etanol ${f1(M.temp(M.HEAT.cEthanol, t))} °C`; }
      case 'elem': { const C = M.CLASSES[M.elemClass(c)]; return `${C.name.toLowerCase()}\n${C.els.join('  ')}${C.note ? `   (${C.note})` : ''}`; }
      case 'poly': { const j = M.polyJoined(c); return `${M.polyBuilding(c) ? "síntesis por deshidratación" : 'hydrolysis'}
monómeros en la cadena ${j + 1}   enlaces ${j}   agua liberada ${j}`; }
      case 'carb': return `lineal   ${LIVE.lin} azúcares, 1 extremo
ramificada ${LIVE.br} azúcares, ${LIVE.ends} extremos`;
      case 'fat': return `saturadas: 0 C=C, se empaquetan, sólidas
insaturadas: 1 C=C cada una, dobladas, líquidas`;
      case 'strand': return `nucleótidos añadidos  ${M.strandCycle(c)}
crece 5′ → 3′`;
      case 'helix': { const s = M.HELIX.seq; return `${s.length} pares de bases   ${f1(M.gcPercent(s))}% G–C
puentes de hidrógeno ${M.hbTotal(s)}`; }
      case 'peptide': return `aminoácidos añadidos  ${M.peptideCycle(c)}
extremo N → extremo C`;
      case 'fold': { const [a, b] = M.foldAt(c); return a === b ? `${M.FOLD.names[a]} structure` : b === 0 ? 'denaturing' : `${M.FOLD.names[a]} → ${M.FOLD.names[b]}`; }
    }
    return '';
  },
});
