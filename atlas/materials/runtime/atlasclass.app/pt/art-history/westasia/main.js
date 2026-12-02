// Unit 7 of AP Art History: West and Central Asia, 500 BCE–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';
import { work } from '../works.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${M.fmtYear(M.mapYear(u))}
${Object.keys(M.SITE).filter(n => M.mapYear(u) >= work(+n).y[0]).length} de ${M.UNIT.works} obras`;
      case 'basin': return `latão, ${M.BASIN.d} cm de diâmetro
assinada ${M.BASIN.signed} vezes`;
      case 'bahram': return `fólio de ${M.BAHRAM.h} × ${M.BAHRAM.w} cm
Tabriz, ${work(189).date}`;
      case 'ardabil': return `${Math.round(100 * M.weaveU(u))}% tecido
${(M.weaveU(u) * M.knotsTotal / 1e6).toFixed(1)} milhões de nós`;
      case 'kaaba': return `volta ${M.circuitOf(u)} de ${M.KAABA.circuits}
no sentido anti-horário`;
      case 'jowo': return `${M.JOWO.rings} voltas, no sentido horário
trazido ${M.JOWO.brought}`;
      case 'isfahan': { const st = M.STAGES[Math.max(M.stageOf(u), 0)]; return `${st.when}\n${st.name.replace(/ \(.*/, '')}`; }
      case 'gayumars': return `${M.GAYU.h} × ${M.GAYU.w} cm
1 de ${M.GAYU.paintings} pinturas`;
      case 'petra': return `cerca de ${M.PETRA.w} m de largura
${Math.round(100 * M.cutU(u))}% da rocha removida`;
      case 'bamiyan': return M.goneU(u) > 0.5 ? `os nichos desde ${M.BAMIYAN.destroyed}
${M.BAMIYAN.west} m e ${M.BAMIYAN.east} m` : `ocidental ${M.BAMIYAN.west} m
oriental ${M.BAMIYAN.east} m`;
      case 'dome': return `cúpula de cerca de ${M.DOME.d} m de diâmetro
${M.DOME.drum} apoios, depois ${M.DOME.arcade}`;
      case 'quran': return `linha ${Math.min(Math.floor(M.penU(u) * M.FOLIO.lines) + 1, M.FOLIO.lines)} de ${M.FOLIO.lines}
da direita para a esquerda`;
    }
    return '';
  },
});
