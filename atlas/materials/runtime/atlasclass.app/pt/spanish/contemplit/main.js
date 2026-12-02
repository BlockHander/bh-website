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
      case 'map': return M.mapU(M.U(s, 'map')).stream > 0.5 ? "o fluxo migrante\nsul do Texas → Meio-Oeste" : "Nuevo México · Texas · Madri\n1964–1982";
      case 'caballo': return `Ulibarrí, ${M.WORKS[0].y}\n${M.cabPhase(M.U(s, 'caballo'))}`;
      case 'tierra': { const p = M.tierraU(M.U(s, 'tierra')); return p.morning > 0.5 ? "na manhã seguinte\nde volta ao trabalho" : p.fear > 0.3 ? "a maldição\ne o chão que aguenta" : p.brother > 0.5 ? "o irmão mais novo também" : p.fall > 0.5 ? "o pai, atingido pelo sol" : "o campo, no calor"; }
      case 'nochebuena': { const p = M.nbU(M.U(s, 'nochebuena')); return p.back > 0.5 ? "de volta para casa\nsem os presentes" : p.stop > 0.5 ? "barrado na porta" : p.walk > 0.9 ? "o repositório" : "véspera de Natal\ndoña María vai ao centro"; }
      case 'montero': { const p = M.monteroU(M.U(s, 'montero')); return `${M.hm(p.min)} h
o sinal: ${p.green ? 'green' : 'red'}`; }
      case 'contexts': return `${Math.floor(M.tlYear(M.U(s, 'contexts')))}
o movimento chicano · a Transición`;
      case 'skill': return "Q1 + Q2: 15% · Q3 + Q4: 35%\nconteúdo + linguagem";
    }
    return '';
  },
});
