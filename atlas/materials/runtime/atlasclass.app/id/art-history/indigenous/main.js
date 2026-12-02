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
${Object.keys(M.SITE).filter(n => M.mapYear(u) >= work(+n).y[0]).length} dari ${M.UNIT.works} karya dibuat`;
      case 'mesa': return `${M.monthOf(u)}: matahari tengah hari ${Math.round(M.noonAlt(u))}° di atas cakrawala
${M.sunlit(u) ? "menjangkau ruangan-ruangan" : "terhalang tonjolan tebing"}`;
      case 'yax': return `Lintel ${M.YAX.lintels.join(', ')}
diresmikan ${M.YAX.dedicated} M`;
      case 'machu': return `sekitar ${M.MACHU.alt.toLocaleString('en-US')} m ke atas
hingga ${M.MACHU.under}% karya berada di bawah tanah`;
      case 'bag': return `${Math.round(M.beadU(u) * M.BAG.beads)} dari ${M.BAG.beads} manik dijahit
manik-manik di atas kulit`;
      case 'hide': return `Sun Dance di tengah
perburuan di sekeliling tepi`;
      case 'head': return `sekitar ${M.HEAD.h} × ${M.HEAD.w} cm
ratusan bulu quetzal`;
      case 'cusco': { const y = M.cuscoYear(u); return `${M.fmtYear(y)}\n${M.shake(y) > 0.05 ? "gempa: dinding-dinding Inka tetap berdiri" : y >= M.CUSCO.convent[0] ? "biara di atas dinding Inka" : "kuil Inka"}`; }
      case 'maize': return `${Math.round(M.raiseU(u) * M.MAIZE.rows * M.MAIZE.per)} butir diangkat
repoussé: dari belakang`;
      case 'tunic': return `${M.TUNIC.h} × ${M.TUNIC.w} cm
seluruhnya t’oqapu`;
      case 'pot': return M.stageOf(u).name;
      case 'templo': return `fase ${M.phaseU(u)} dari ${M.TEMPLO.phases}
masing-masing dibangun di atas yang sebelumnya`;
      case 'mask': return `${M.openU(u) > 0.5 ? "terbuka: sisi dalam" : "tertutup: makhluk di sisi luar"}`;
      case 'chavin': return `Lanzón sekitar ${M.CHAVIN.lanzon} m
sekitar ${M.CHAVIN.alt.toLocaleString('en-US')} m ke atas`;
      case 'serpent': return `panjang sekitar ${M.SERPENT.ft.toLocaleString('en-US')} ft
kepala mengarah ke ${Math.round(M.sunsetAz)}°`;
    }
    return '';
  },
});
