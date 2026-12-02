// Chapter 4: Earth's history, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still: about one half-life gone, the clock's hand in the afternoon, oxygen just rising
  state: (clock, reduced) => ({ c: reduced ? 4 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'decay': { const n = M.halvesAt(c), p = M.parentsAt(n); return `${F(n, 2)} meias-vidas   pai ${p}   filho ${M.DECAY.n - p}
pai esperado: ${F(100 * M.left(n), 1)}`; }
      case 'age': return `Terra: ${M.EARTH_AGE} ± ${M.EARTH_ERR} bilhões de anos
assoalho oceânico mais antigo: cerca de ${M.OLDEST_FLOOR} milhões de anos`;
      case 'seafloor': { const km = M.probeKm(c); return `testemunho a ${k(km)} km da cadeia
idade = distância ÷ ${M.FLOOR.halfRate} cm/ano = ${F(M.ageAt(km))} milhões de anos`; }
      case 'clock': { const h = M.clockNow(c); return `${M.hm(h)} no relógio
${F(M.EARTH_AGE * (1 - h / 24), 3)} bilhões de anos atrás`; }
      case 'oxygen': { const g = M.oxyGa(c); return `${F(g, 2)} bilhões de anos atrás
oxigênio a ${M.o2At(g) < 0.01 && M.o2At(g) > 0 ? '< 1' : Math.round(100 * M.o2At(g))}% do nível atual (esquemático)`; }
    }
    return '';
  },
});
