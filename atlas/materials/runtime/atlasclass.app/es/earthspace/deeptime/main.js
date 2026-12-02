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
      case 'decay': { const n = M.halvesAt(c), p = M.parentsAt(n); return `${F(n, 2)} vidas medias   padre ${p}   hijo ${M.DECAY.n - p}
padre esperado: ${F(100 * M.left(n), 1)}`; }
      case 'age': return `Tierra: ${M.EARTH_AGE} ± ${M.EARTH_ERR} mil millones de años
fondo oceánico más antiguo: cerca de ${M.OLDEST_FLOOR} millones de años`;
      case 'seafloor': { const km = M.probeKm(c); return `núcleo de perforación a ${k(km)} km de la dorsal
edad = distancia ÷ ${M.FLOOR.halfRate} cm/año = ${F(M.ageAt(km))} millones de años`; }
      case 'clock': { const h = M.clockNow(c); return `${M.hm(h)} en el reloj
hace ${F(M.EARTH_AGE * (1 - h / 24), 3)} mil millones de años`; }
      case 'oxygen': { const g = M.oxyGa(c); return `hace ${F(g, 2)} mil millones de años
oxígeno ${M.o2At(g) < 0.01 && M.o2At(g) > 0 ? '< 1' : Math.round(100 * M.o2At(g))}% del nivel actual (esquemático)`; }
    }
    return '';
  },
});
