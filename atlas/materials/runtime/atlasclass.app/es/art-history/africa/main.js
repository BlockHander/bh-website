// Unit 6 of AP Art History: Africa, 1100–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { work } from '../works.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': { const y = M.mapYear(u); return `${y} d. C.
${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} de ${M.UNIT.works} obras`; }
      case 'djenne': return `${M.monthOf(u)}
plataforma a ${M.DJENNE.plat} m sobre el mercado`;
      case 'benin': return `jefe ${Math.round(M.RANKS[0].h * 100)}%, guerreros ${Math.round(M.RANKS[1].h * 100)}%
asistentes ${Math.round(M.RANKS[2].h * 100)}% de la altura`;
      case 'stool': return `${M.tipU(u) > 0.5 ? "de lado, sobre su propio taburete" : "bajando del cielo"}
nadie se sienta en él, nunca toca el suelo`;
      case 'ndop': return `${M.NDOP.cm} cm
cabeza de aproximadamente un tercio de la figura`;
      case 'nkisi': return `un clavo por cada juramento
${M.NKISI.cm} cm`;
      case 'pwo': return "rostro de mujer\nbailada por un hombre";
      case 'ikenga': return "cuernos: empuje\ncuchillo: la mano derecha";
      case 'aka': return "cuentas: riqueza\nelefante y leopardo: el rey";
      case 'olowe': return `${work(180).artist}\n${work(180).date}`;
      case 'mblo': return "máscara y modelo\nun retrato en representación";
      case 'sowei': return "la usan mujeres\niniciación Sande";
      case 'lukasa': return `cuenta ${Math.min(Math.floor(M.readU(u) * (M.LUKASA.stops - 1)) + 1, M.LUKASA.stops)} de ${M.LUKASA.stops}
se lee en voz alta, nunca igual dos veces`;
      case 'byeri': return `${M.byeriState(u)}\n${work(179).date}`;
      case 'zimbabwe': { const r = M.readingAt(u); return u < 0.5 ? `muro de ${M.ZIMB.h} m de alto, ${M.ZIMB.len} m de largo
torre de ${M.ZIMB.tower} m` : `${r.y}\n${r.who}`; }
    }
    return '';
  },
});
