// Unit 3 of AP Art History: Early Europe and Colonial Americas, 200–1750 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { work } from '../works.js';
import * as M from './model.js';

// the work on each scene's page, for the readouts that just name its date and medium
const WORK_OF = Object.fromEntries(PAGES.filter(p => p.work).map(p => [p.scene, p.work]));
const dm = n => `${work(n).date.split(/; |\. (?=[A-Z])/)[0]}\n${work(n).medium.split(/[;,(]/)[0].trim().toLowerCase()}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': { const y = M.mapYear(u); return `${M.fmtYear(y)}
${Object.keys(M.SITE).length} में से ${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} कृतियाँ`; }
      case 'chartres': return `वॉल्ट लगभग ${M.CHARTRES.vault} मी ऊँचा
${M.CHARTRES.fire}–${M.CHARTRES.done} में पुनर्निर्मित`;
      case 'alhambra': return `${M.LIONS.columns} स्तंभ
${M.LIONS.lions} शेर, ${M.LIONS.channels} नालियाँ`;
      case 'sistine': return `${M.SISTINE.scenes} जेनेसिस दृश्य
${M.SISTINE.prophets} पैग़ंबर, ${M.SISTINE.sibyls} सिबिल`;
      case 'sabina': return `${M.SABINA.columns} पुनः प्रयुक्त स्तंभ
लगभग 422–432 ई.`;
      case 'hagia': return `गुंबद लगभग ${M.HAGIA.d} मी चौड़ा
आधार पर ${M.HAGIA.windows} खिड़कियाँ`;
      case 'cordoba': return `${M.CORDOBA.begun} में आरंभ
आज ${M.CORDOBA.columns} स्तंभ`;
      case 'david': return `काँसा, ${M.DAVID.cm} सेमी
भार दाएँ पैर पर`;
      case 'selim': return `गुंबद ${M.SELIM.d} मी चौड़ा
मीनारें लगभग ${M.SELIM.mh} मी`;
      case 'bayeux': return `${M.BAYEUX.m} मी × ${M.BAYEUX.cm} सेमी
ऊँचाई से लगभग ${Math.round(M.BAYEUX.m * 100 / M.BAYEUX.cm)} गुना लंबा`;
      case 'rottgen': return `चित्रित लकड़ी, लगभग ${M.ROTTGEN.cm} सेमी
लगभग 1300–1325 ई.`;
      case 'supper': return `लगभग ${M.SUPPER.h} × ${M.SUPPER.w} सेमी
${M.SUPPER.restored} में पुनर्स्थापित`;
      case 'versailles': return `शीश महल (हॉल ऑफ़ मिरर्स): लगभग ${M.MIRRORS.m} मी
${M.MIRRORS.arches} मेहराब, ${M.MIRRORS.mirrors} दर्पण`;
      case 'mendoza': return `${M.MENDOZA.years} वर्ष-चिह्नों में से ${M.mendozaYears(u)}
${M.MENDOZA.founded} में स्थापित`;
    }
    return WORK_OF[page.scene] ? dm(WORK_OF[page.scene]) : '';
  },
});
