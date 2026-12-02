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
      case 'map': return M.mapU(M.U(s, 'map')).stream > 0.5 ? "arus migran\nTexas Selatan → Midwest" : "Nuevo México · Texas · Madrid\n1964–1982";
      case 'caballo': return `Ulibarrí, ${M.WORKS[0].y}\n${M.cabPhase(M.U(s, 'caballo'))}`;
      case 'tierra': { const p = M.tierraU(M.U(s, 'tierra')); return p.morning > 0.5 ? "keesokan paginya\nkembali bekerja" : p.fear > 0.3 ? "kutukan\ndan tanah yang bertahan" : p.brother > 0.5 ? "adik laki-laki juga" : p.fall > 0.5 ? "sang ayah, tersengat matahari" : "ladang, dalam panas"; }
      case 'nochebuena': { const p = M.nbU(M.U(s, 'nochebuena')); return p.back > 0.5 ? "kembali ke rumah\ntanpa hadiah" : p.stop > 0.5 ? "dihentikan di pintu" : p.walk > 0.9 ? "penyimpanan" : "Malam Natal\ndoña María pergi ke pusat kota"; }
      case 'montero': { const p = M.monteroU(M.U(s, 'montero')); return `${M.hm(p.min)} pagi
lampu: ${p.green ? 'green' : 'red'}`; }
      case 'contexts': return `${Math.floor(M.tlYear(M.U(s, 'contexts')))}
gerakan Chicano · Transición`;
      case 'skill': return "Q1 + Q2: 15% · Q3 + Q4: 35%\nisi + bahasa";
    }
    return '';
  },
});
