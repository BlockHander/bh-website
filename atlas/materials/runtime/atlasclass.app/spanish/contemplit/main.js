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
      case 'map': return M.mapU(M.U(s, 'map')).stream > 0.5 ? 'the migrant stream\nSouth Texas → the Midwest' : 'Nuevo México · Texas · Madrid\n1964–1982';
      case 'caballo': return `Ulibarrí, ${M.WORKS[0].y}\n${M.cabPhase(M.U(s, 'caballo'))}`;
      case 'tierra': { const p = M.tierraU(M.U(s, 'tierra')); return p.morning > 0.5 ? 'the next morning\nback to work' : p.fear > 0.3 ? 'the curse\nand the ground holds' : p.brother > 0.5 ? 'the younger brother too' : p.fall > 0.5 ? 'the father, struck by the sun' : 'the field, in the heat'; }
      case 'nochebuena': { const p = M.nbU(M.U(s, 'nochebuena')); return p.back > 0.5 ? 'home again\nwithout the gifts' : p.stop > 0.5 ? 'stopped at the door' : p.walk > 0.9 ? 'the store' : 'Christmas Eve\ndoña María goes downtown'; }
      case 'montero': { const p = M.monteroU(M.U(s, 'montero')); return `${M.hm(p.min)} a.m.\nthe light: ${p.green ? 'green' : 'red'}`; }
      case 'contexts': return `${Math.floor(M.tlYear(M.U(s, 'contexts')))}\nthe Chicano movement · the Transición`;
      case 'skill': return 'Q1 + Q2: 15% · Q3 + Q4: 35%\ncontent + language';
    }
    return '';
  },
});
