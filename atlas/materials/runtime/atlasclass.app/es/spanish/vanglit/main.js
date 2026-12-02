// Chapter 6 of AP Spanish Literature and Culture: teatro y poesía del siglo XX (Unit 6), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const y = M.mapYear(M.U(s, 'map')), w = [...M.WORKS].reverse().find(x => x.year <= y); return `${Math.round(y)}\n${w ? `${w.who.split(' ').at(-1)}, ${w.year}` : "el siglo se abre"}`; }
      case 'house': { const p = M.houseU(M.U(s, 'house')); return `${M.MOURNING_YEARS} años de luto
Adela: ${p.go > 0.5 ? "en la puerta" : 'inside'}`; }
      case 'dog': { const f = M.dogU(M.U(s, 'dog')).fall; return `${M.ACTORS} actores, todos los papeles
el hombre: ${f > 0.8 ? "un perro" : f > 0.3 ? "convirtiéndose en perro" : "un hombre"}`; }
      case 'road': { const p = M.roadU(M.U(s, 'road')); return p.led > 0.05 ? "“entre los cinco tricornios”\na la cárcel" : p.guards > 0.3 ? "el olmo\n“codo con codo”" : "“va a Sevilla a ver los toros”\nlibre"; }
      case 'meter': { const p = M.meterU(M.U(s, 'meter')); return `${Math.min(Math.floor(p.count), 8)} de 8 sílabas
asonancia ${M.ASSONANCE}${p.ties > 0.5 ? " en cada verso par" : ''}`; }
      case 'city': return "verso libre, anáfora “Sucede que …”";
      case 'abuelos': { const p = M.abuelosU(M.U(s, 'abuelos')), k = Math.min(Math.floor(p.climb), M.STEPS.length - 1); return `Guillén ${M.WORKS[2].year}: dos abuelos
Morejón ${M.WORKS[7].year}: ${M.STEPS[k]}`; }
      case 'mirror': return "desdoblamiento\n“yo” frente a “tú”";
      case 'tear': { const p = M.tearU(M.U(s, 'tear')); return p.weigh > 0.3 ? "“Dolor de siglos”\n“Todo su peso”" : "11 · 11 · 11 · 5\nuna lágrima"; }
      case 'explain': { const p = M.explainU(M.U(s, 'explain')); return p.theme > 0.5 ? "pistas → época → tema\nLorca, 1928" : `${Math.min(Math.floor(p.go), M.CLUES)} de ${M.CLUES} pistas`; }
    }
    return '';
  },
});
