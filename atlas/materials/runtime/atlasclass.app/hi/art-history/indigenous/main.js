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
${M.UNIT.works} में से ${Object.keys(M.SITE).filter(n => M.mapYear(u) >= work(+n).y[0]).length} कार्य बने`;
      case 'mesa': return `${M.monthOf(u)}: दोपहर का सूरज ${Math.round(M.noonAlt(u))}° ऊपर
${M.sunlit(u) ? "कमरों तक पहुँचता है" : "छज्जे से रुका हुआ"}`;
      case 'yax': return `लिंटल ${M.YAX.lintels.join(', ')}
${M.YAX.dedicated} ईस्वी में समर्पित`;
      case 'machu': return `लगभग ${M.MACHU.alt.toLocaleString('en-US')} m ऊपर
काम का ${M.MACHU.under}% तक भूमिगत`;
      case 'bag': return `${M.BAG.beads} में से ${Math.round(M.beadU(u) * M.BAG.beads)} मनके सिले गए
चमड़े पर मनकों का काम`;
      case 'hide': return `बीच में सूर्य नृत्य
किनारे पर शिकार`;
      case 'head': return `लगभग ${M.HEAD.h} × ${M.HEAD.w} cm
सैकड़ों क्वेट्ज़ल पंख`;
      case 'cusco': { const y = M.cuscoYear(u); return `${M.fmtYear(y)}\n${M.shake(y) > 0.05 ? "भूकंप: इंका दीवारें खड़ी रहती हैं" : y >= M.CUSCO.convent[0] ? "इंका दीवारों पर मठ" : "इंका मंदिर"}`; }
      case 'maize': return `${Math.round(M.raiseU(u) * M.MAIZE.rows * M.MAIZE.per)} दाने उभारे गए
रेपूसे: पीछे से`;
      case 'tunic': return `${M.TUNIC.h} × ${M.TUNIC.w} cm
सब तोकापु`;
      case 'pot': return M.stageOf(u).name;
      case 'templo': return `${M.TEMPLO.phases} में से चरण ${M.phaseU(u)}
हर एक पिछले के ऊपर बना`;
      case 'mask': return `${M.openU(u) > 0.5 ? "खुला: भीतरी चेहरा" : "बंद: बाहरी प्राणी"}`;
      case 'chavin': return `लानसोन लगभग ${M.CHAVIN.lanzon} m
लगभग ${M.CHAVIN.alt.toLocaleString('en-US')} m ऊपर`;
      case 'serpent': return `लगभग ${M.SERPENT.ft.toLocaleString('en-US')} ft लंबा
सिर ${Math.round(M.sunsetAz)}° की ओर`;
    }
    return '';
  },
});
