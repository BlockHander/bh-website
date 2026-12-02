// Chapter 8: Escritores contemporáneos de Estados Unidos y España, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': return M.mapU(M.U(s, 'map')).stream > 0.5 ? "la corriente migrante\nsur de Texas → el Medio Oeste" : "Nuevo México · Texas · Madrid\n1964–1982";
      case 'caballo': return `Ulibarrí, ${M.WORKS[0].y}\n${M.cabPhase(M.U(s, 'caballo'))}`;
      case 'tierra': { const p = M.tierraU(M.U(s, 'tierra')); return p.morning > 0.5 ? "a la mañana siguiente\nde vuelta al trabajo" : p.fear > 0.3 ? "la maldición\ny la tierra resiste" : p.brother > 0.5 ? "el hermano menor también" : p.fall > 0.5 ? "el padre, golpeado por el sol" : "el campo, bajo el calor"; }
      case 'nochebuena': { const p = M.nbU(M.U(s, 'nochebuena')); return p.back > 0.5 ? "de nuevo en casa\nsin los regalos" : p.stop > 0.5 ? "detenido en la puerta" : p.walk > 0.9 ? "el almacén" : "Nochebuena\ndoña María va al centro"; }
      case 'montero': { const p = M.monteroU(M.U(s, 'montero')); return `${M.hm(p.min)} a. m.
el semáforo: ${p.green ? 'green' : 'red'}`; }
      case 'contexts': return `${Math.floor(M.tlYear(M.U(s, 'contexts')))}
el movimiento chicano · la Transición`;
      case 'skill': return "P1 + P2: 15% · P3 + P4: 35%\ncontenido + lengua";
    }
    return '';
  },
});
