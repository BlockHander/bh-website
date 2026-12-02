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
      case 'map': return `${M.fmtYear(M.mapYear(u))}\n${Object.keys(M.SITE).filter(n => M.mapYear(u) >= work(+n).y[0]).length} of ${M.UNIT.works} works made`;
      case 'mesa': return `${M.monthOf(u)}: noon sun ${Math.round(M.noonAlt(u))}° up\n${M.sunlit(u) ? 'reaches the rooms' : 'blocked by the overhang'}`;
      case 'yax': return `Lintels ${M.YAX.lintels.join(', ')}\ndedicated ${M.YAX.dedicated} CE`;
      case 'machu': return `about ${M.MACHU.alt.toLocaleString('en-US')} m up\nup to ${M.MACHU.under}% of the work underground`;
      case 'bag': return `${Math.round(M.beadU(u) * M.BAG.beads)} of ${M.BAG.beads} beads sewn\nbeadwork on leather`;
      case 'hide': return `Sun Dance at the centre\nthe hunt around the edge`;
      case 'head': return `about ${M.HEAD.h} × ${M.HEAD.w} cm\nhundreds of quetzal feathers`;
      case 'cusco': { const y = M.cuscoYear(u); return `${M.fmtYear(y)}\n${M.shake(y) > 0.05 ? 'earthquake: the Inka walls stand' : y >= M.CUSCO.convent[0] ? 'convent on the Inka walls' : 'the Inka temple'}`; }
      case 'maize': return `${Math.round(M.raiseU(u) * M.MAIZE.rows * M.MAIZE.per)} kernels raised\nrepoussé: from the back`;
      case 'tunic': return `${M.TUNIC.h} × ${M.TUNIC.w} cm\nall t’oqapu`;
      case 'pot': return M.stageOf(u).name;
      case 'templo': return `phase ${M.phaseU(u)} of ${M.TEMPLO.phases}\neach built over the last`;
      case 'mask': return `${M.openU(u) > 0.5 ? 'open: the inner face' : 'closed: the outer creature'}`;
      case 'chavin': return `Lanzón about ${M.CHAVIN.lanzon} m\nabout ${M.CHAVIN.alt.toLocaleString('en-US')} m up`;
      case 'serpent': return `about ${M.SERPENT.ft.toLocaleString('en-US')} ft long\nhead toward ${Math.round(M.sunsetAz)}°`;
    }
    return '';
  },
});
