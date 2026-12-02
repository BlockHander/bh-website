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
      case 'map': { const y = M.mapYear(u); return `${y} ई.
${M.UNIT.works} में से ${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} कृतियाँ`; }
      case 'djenne': return `${M.monthOf(u)}
चबूतरा बाज़ार से ${M.DJENNE.plat} m ऊपर`;
      case 'benin': return `सरदार ${Math.round(M.RANKS[0].h * 100)}%, योद्धा ${Math.round(M.RANKS[1].h * 100)}%
परिचारक ऊँचाई का ${Math.round(M.RANKS[2].h * 100)}%`;
      case 'stool': return `${M.tipU(u) > 0.5 ? "करवट लिए, अपने ही आसन पर" : "आकाश से नीचे उतरता"}
कभी उस पर बैठा नहीं जाता, कभी ज़मीन पर नहीं रखा जाता`;
      case 'ndop': return `${M.NDOP.cm} cm
सिर आकृति का लगभग तिहाई`;
      case 'nkisi': return `हर शपथ के लिए एक कील
${M.NKISI.cm} cm`;
      case 'pwo': return "स्त्री का चेहरा\nपुरुष द्वारा नचाया जाता";
      case 'ikenga': return "सींग: प्रेरणा\nचाकू: दायाँ हाथ";
      case 'aka': return "मनके: संपदा\nहाथी और तेंदुआ: राजा";
      case 'olowe': return `${work(180).artist}\n${work(180).date}`;
      case 'mblo': return "मुखौटा और चित्रित व्यक्ति\nप्रदर्शन में व्यक्तिचित्र";
      case 'sowei': return "स्त्रियों द्वारा पहना जाता\nसांदे दीक्षा";
      case 'lukasa': return `मनका ${Math.min(Math.floor(M.readU(u) * (M.LUKASA.stops - 1)) + 1, M.LUKASA.stops)} / ${M.LUKASA.stops}
ज़ोर से पढ़ा जाता, कभी दो बार एक जैसा नहीं`;
      case 'byeri': return `${M.byeriState(u)}\n${work(179).date}`;
      case 'zimbabwe': { const r = M.readingAt(u); return u < 0.5 ? `दीवार ${M.ZIMB.h} m ऊँची, ${M.ZIMB.len} m लंबी
मीनार ${M.ZIMB.tower} m` : `${r.y}\n${r.who}`; }
    }
    return '';
  },
});
