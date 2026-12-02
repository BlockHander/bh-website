// Unit 8 of AP Art History: South, East, and Southeast Asia, 300 BCE–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';
import { work } from '../works.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': { const y = M.mapYear(u); return `${M.fmtYear(y)}\n${Object.keys(M.SITE).filter(n => y >= work(+n).y[0]).length} of ${M.UNIT.works} works`; }
      case 'crown': return `sheet gold and jade, ${M.CROWN.cm} cm high\nfifth to sixth century CE`;
      case 'vases': return `porcelain, about ${M.VASES.cm} cm each\ndated ${M.VASES.year}`;
      case 'sukju': return 'ink and colour on silk\nprobably 1455';
      case 'korin': return `each screen ${M.KORIN.h} × ${M.KORIN.w} cm\n${Math.round(100 * M.foldU(u))}% opened flat`;
      case 'wave': return `${M.WAVE.h} × ${M.WAVE.w} cm\nPrussian blue, imported`;
      case 'sanchi': return `${M.SANCHI.d} m across, ${M.SANCHI.h} m high\nwalked ${Math.round(Math.min(Math.max((M.walkBearing(u) - 90) / 360, 0), 1) * 100)}% of the way round`;
      case 'warriors': { const b = M.buildU(u); return `${b.filter(x => x > 0.99).length} of ${M.PARTS.length} parts in place\nmore than ${M.n0(M.ARMY.figures)} figures in all`; }
      case 'dai': return `painted silk, ${M.DAI.cm} cm long\nunderworld · earth · heaven`;
      case 'todaiji': return `hall about ${M.TODAI.wide} m wide (first: ${M.TODAI.wideOld} m)\nBuddha about ${M.TODAI.buddha} m`;
      case 'lakshmana': { const r = M.riseU(u), i = r.filter(x => x > 0.5).length; return `dedicated ${M.LAK.year} CE\n${i ? M.LAK.roofs[i - 1] : 'the platform'}`; }
      case 'fankuan': return `${M.FAN.h} × ${M.FAN.w} cm\nink and colour on silk`;
      case 'nataraja': return 'cast bronze, lost wax\nChola dynasty, Tamil Nadu';
      case 'sanjo': return `${M.SANJO.h} × ${M.SANJO.w} cm\nread ${Math.round(100 * M.scrollU(u))}%, right to left`;
      case 'forbidden': { const p = M.placeOn(M.walkZ(u)); return `${p.name}\n${M.FORB.long} × ${M.FORB.wide} m`; }
      case 'mao': return `${M.n0(Math.round(M.copiesU(u) * M.MAO.copies / 1e6))} million copies\nof about ${M.MAO.copies / 1e6} million`;
      case 'longmen': return `Vairocana ${M.LONG.vairocana} m\n${M.n0(M.LONG.caves)} caves and niches`;
      case 'borobudur': { const v = M.climb(u); return `level ${v.lvl + 2} of 9\n${M.REALM3[M.realmOf(v.lvl)]}`; }
      case 'angkor': { const r = M.stageU(u), i = r.filter(x => x > 0.5).length; return `${i ? M.STAGES[i - 1] : 'the plain'}\ncentral tower about ${M.ANGKOR.tower} m`; }
      case 'jahangir': return `${M.JAH.h} × ${M.JAH.w} cm\nwatercolour, gold and ink on paper`;
      case 'taj': return `built ${M.TAJ.from}–${M.TAJ.to}\nabout ${M.TAJ.h} m to the finial`;
      case 'ryoanji': { const h = M.hiddenFrom(M.viewX(u)).length; return `${M.RYO.rocks - h} of ${M.RYO.rocks} rocks in view\n${h} hidden from this seat`; }
    }
    return '';
  },
});
