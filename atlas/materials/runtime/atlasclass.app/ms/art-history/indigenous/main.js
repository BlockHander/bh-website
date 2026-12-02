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
${Object.keys(M.SITE).filter(n => M.mapYear(u) >= work(+n).y[0]).length} daripada ${M.UNIT.works} karya dibuat`;
      case 'mesa': return `${M.monthOf(u)}: matahari tengah hari ${Math.round(M.noonAlt(u))}° tinggi
${M.sunlit(u) ? "sampai ke bilik" : "dihalang oleh tebing menjorok"}`;
      case 'yax': return `Lintel ${M.YAX.lintels.join(', ')}
diabdikan ${M.YAX.dedicated} CE`;
      case 'machu': return `kira-kira ${M.MACHU.alt.toLocaleString('en-US')} m ke atas
sehingga ${M.MACHU.under}% kerja di bawah tanah`;
      case 'bag': return `${Math.round(M.beadU(u) * M.BAG.beads)} daripada ${M.BAG.beads} manik dijahit
kerja manik pada kulit`;
      case 'hide': return `Sun Dance di tengah
perburuan di sekeliling tepi`;
      case 'head': return `kira-kira ${M.HEAD.h} × ${M.HEAD.w} cm
ratusan bulu quetzal`;
      case 'cusco': { const y = M.cuscoYear(u); return `${M.fmtYear(y)}\n${M.shake(y) > 0.05 ? "gempa bumi: dinding Inka kekal berdiri" : y >= M.CUSCO.convent[0] ? "biara di atas dinding Inka" : "kuil Inka"}`; }
      case 'maize': return `${Math.round(M.raiseU(u) * M.MAIZE.rows * M.MAIZE.per)} biji jagung ditimbulkan
repoussé: dari belakang`;
      case 'tunic': return `${M.TUNIC.h} × ${M.TUNIC.w} cm
semuanya t’oqapu`;
      case 'pot': return M.stageOf(u).name;
      case 'templo': return `fasa ${M.phaseU(u)} daripada ${M.TEMPLO.phases}
setiap satu dibina di atas yang sebelumnya`;
      case 'mask': return `${M.openU(u) > 0.5 ? "terbuka: wajah dalam" : "tertutup: makhluk luar"}`;
      case 'chavin': return `Lanzón kira-kira ${M.CHAVIN.lanzon} m
kira-kira ${M.CHAVIN.alt.toLocaleString('en-US')} m ke atas`;
      case 'serpent': return `kira-kira ${M.SERPENT.ft.toLocaleString('en-US')} kaki panjang
kepala menghala ke ${Math.round(M.sunsetAz)}°`;
    }
    return '';
  },
});
