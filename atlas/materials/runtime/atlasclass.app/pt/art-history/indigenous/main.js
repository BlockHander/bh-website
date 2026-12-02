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
${Object.keys(M.SITE).filter(n => M.mapYear(u) >= work(+n).y[0]).length} de ${M.UNIT.works} obras feitas`;
      case 'mesa': return `${M.monthOf(u)}: sol do meio-dia a ${Math.round(M.noonAlt(u))}° de altura
${M.sunlit(u) ? "alcança os aposentos" : "barrado pela saliência"}`;
      case 'yax': return `Vergas ${M.YAX.lintels.join(', ')}
dedicadas em ${M.YAX.dedicated} d.C.`;
      case 'machu': return `cerca de ${M.MACHU.alt.toLocaleString('en-US')} m de altura
até ${M.MACHU.under}% do trabalho no subsolo`;
      case 'bag': return `${Math.round(M.beadU(u) * M.BAG.beads)} de ${M.BAG.beads} miçangas costuradas
bordado de miçangas sobre couro`;
      case 'hide': return `Dança do Sol no centro
a caçada em volta da borda`;
      case 'head': return `cerca de ${M.HEAD.h} × ${M.HEAD.w} cm
centenas de penas de quetzal`;
      case 'cusco': { const y = M.cuscoYear(u); return `${M.fmtYear(y)}\n${M.shake(y) > 0.05 ? "terremoto: os muros incas resistem" : y >= M.CUSCO.convent[0] ? "convento sobre os muros incas" : "o templo inca"}`; }
      case 'maize': return `${Math.round(M.raiseU(u) * M.MAIZE.rows * M.MAIZE.per)} grãos levantados
repuxado: pelo avesso`;
      case 'tunic': return `${M.TUNIC.h} × ${M.TUNIC.w} cm
tudo t’oqapu`;
      case 'pot': return M.stageOf(u).name;
      case 'templo': return `fase ${M.phaseU(u)} de ${M.TEMPLO.phases}
cada uma construída sobre a anterior`;
      case 'mask': return `${M.openU(u) > 0.5 ? "aberta: a face interna" : "fechada: a criatura externa"}`;
      case 'chavin': return `Lanzón com cerca de ${M.CHAVIN.lanzon} m
cerca de ${M.CHAVIN.alt.toLocaleString('en-US')} m de altura`;
      case 'serpent': return `cerca de ${M.SERPENT.ft.toLocaleString('en-US')} pés de comprimento
cabeça voltada para ${Math.round(M.sunsetAz)}°`;
    }
    return '';
  },
});
