// Unit 1 of AP Art History: global prehistory, 30,000–500 BCE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${M.fmtYear(M.mapYear(u))}
escala logarítmica: anos antes do presente`;
      case 'strata': return `${M.SLABS} placas pintadas
camada datada de ${M.STRATA[2].bp}`;
      case 'ambum': return `grauvaca, cerca de ${M.AMBUM.cm} cm
c. 1500 a.C.`;
      case 'tlatilco': return "cerâmica, feita à mão\n1200–900 a.C.";
      case 'sacrum': return "osso de um camelídeo extinto\n14,000–7000 a.C.";
      case 'tassili': { const y = M.saharaYear(u); return `${M.fmtYear(y)}\n${M.wetness(y) > 0.5 ? "Saara verde" : 'desert'}`; }
      case 'beaker': return `${M.BEAKER.h} cm de altura, ${M.BEAKER.d} cm de largura
4200–3500 a.C.`;
      case 'stele': return "arenito\nquarto milênio a.C.";
      case 'cong': return `jade: Mohs ${M.CONG.mohsJade}
ferro: Mohs ${M.CONG.mohsIron}`;
      case 'lapita': return `${M.fmtYear(M.lapYear(u))}
${M.LAPITA.filter(p => p.y <= M.lapYear(u)).length} de ${M.LAPITA.length} lugares alcançados`;
      case 'lascaux': return `maior auroque com cerca de ${M.LASCAUX.bull} m
15,000–13,000 a.C.`;
      case 'henge': return `${M.monthOf(u)}: nascer do sol a ${Math.round(M.sunBearing(u))}°
eixo ${M.HENGE.axis}°`;
    }
    return '';
  },
});
