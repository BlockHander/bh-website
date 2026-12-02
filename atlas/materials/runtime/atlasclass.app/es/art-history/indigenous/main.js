// Unit 5 of AP Art History: the Indigenous Americas, 1000 BCE–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';
import { work } from '../works.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${M.fmtYear(M.mapYear(u))}
${Object.keys(M.SITE).filter(n => M.mapYear(u) >= work(+n).y[0]).length} de ${M.UNIT.works} obras hechas`;
      case 'mesa': return `${M.monthOf(u)}: sol del mediodía a ${Math.round(M.noonAlt(u))}° de altura
${M.sunlit(u) ? "llega a las habitaciones" : "bloqueado por el saliente"}`;
      case 'yax': return `Dinteles ${M.YAX.lintels.join(', ')}
dedicados en ${M.YAX.dedicated} d. C.`;
      case 'machu': return `a unos ${M.MACHU.alt.toLocaleString('en-US')} m de altura
hasta ${M.MACHU.under}% de la obra bajo tierra`;
      case 'bag': return `${Math.round(M.beadU(u) * M.BAG.beads)} de ${M.BAG.beads} cuentas cosidas
chaquira sobre cuero`;
      case 'hide': return `La Danza del Sol al centro
la cacería alrededor del borde`;
      case 'head': return `de unos ${M.HEAD.h} × ${M.HEAD.w} cm
cientos de plumas de quetzal`;
      case 'cusco': { const y = M.cuscoYear(u); return `${M.fmtYear(y)}\n${M.shake(y) > 0.05 ? "terremoto: los muros incas resisten" : y >= M.CUSCO.convent[0] ? "convento sobre los muros incas" : "el templo inca"}`; }
      case 'maize': return `${Math.round(M.raiseU(u) * M.MAIZE.rows * M.MAIZE.per)} granos levantados
repoussé: desde atrás`;
      case 'tunic': return `${M.TUNIC.h} × ${M.TUNIC.w} cm
todo t’oqapu`;
      case 'pot': return M.stageOf(u).name;
      case 'templo': return `fase ${M.phaseU(u)} de ${M.TEMPLO.phases}
cada una construida sobre la anterior`;
      case 'mask': return `${M.openU(u) > 0.5 ? "abierta: el rostro interior" : "cerrada: la criatura exterior"}`;
      case 'chavin': return `Lanzón de unos ${M.CHAVIN.lanzon} m
a unos ${M.CHAVIN.alt.toLocaleString('en-US')} m de altura`;
      case 'serpent': return `de unos ${M.SERPENT.ft.toLocaleString('en-US')} pies de largo
cabeza hacia ${Math.round(M.sunsetAz)}°`;
    }
    return '';
  },
});
