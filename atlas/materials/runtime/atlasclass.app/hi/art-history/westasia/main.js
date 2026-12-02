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
${M.UNIT.works} में से ${Object.keys(M.SITE).filter(n => M.mapYear(u) >= work(+n).y[0]).length} कृतियाँ`;
      case 'basin': return `पीतल, ${M.BASIN.d} cm चौड़ा
${M.BASIN.signed} बार हस्ताक्षरित`;
      case 'bahram': return `पृष्ठ ${M.BAHRAM.h} × ${M.BAHRAM.w} cm
तबरेज़, ${work(189).date}`;
      case 'ardabil': return `${Math.round(100 * M.weaveU(u))}% बुना हुआ
${(M.weaveU(u) * M.knotsTotal / 1e6).toFixed(1)} मिलियन गाँठें`;
      case 'kaaba': return `फेरा ${M.circuitOf(u)} / ${M.KAABA.circuits}
वामावर्त`;
      case 'jowo': return `${M.JOWO.rings} फेरे, दक्षिणावर्त
लाया गया ${M.JOWO.brought}`;
      case 'isfahan': { const st = M.STAGES[Math.max(M.stageOf(u), 0)]; return `${st.when}\n${st.name.replace(/ \(.*/, '')}`; }
      case 'gayumars': return `${M.GAYU.h} × ${M.GAYU.w} cm
${M.GAYU.paintings} में से 1 चित्र`;
      case 'petra': return `लगभग ${M.PETRA.w} m चौड़ा
चट्टान का ${Math.round(100 * M.cutU(u))}% काट दिया गया`;
      case 'bamiyan': return M.goneU(u) > 0.5 ? `${M.BAMIYAN.destroyed} से आले (niches)
${M.BAMIYAN.west} m और ${M.BAMIYAN.east} m` : `पश्चिमी ${M.BAMIYAN.west} m
पूर्वी ${M.BAMIYAN.east} m`;
      case 'dome': return `गुंबद लगभग ${M.DOME.d} m चौड़ा
${M.DOME.drum} सहारे, फिर ${M.DOME.arcade}`;
      case 'quran': return `${M.FOLIO.lines} में से पंक्ति ${Math.min(Math.floor(M.penU(u) * M.FOLIO.lines) + 1, M.FOLIO.lines)}
दाएँ से बाएँ`;
    }
    return '';
  },
});
