// Chapter 1: reading Latin prose, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['helv'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const sc = page.scene;
    if (sc === 'gaul') return page.look?.helv ? `हेल्वेती: ${M.HELV.long} × ${M.HELV.wide} मील
${M.HELV.oppida} नगर जले` : `Gallia est omnis divisa in partes tres
अब: ${M.PARTS[M.gaulU(M.U(s, 'gaul')).k].la}`;
    if (M.S[sc]) { const D = M.S[sc]; return `Caesar ${D.ref}: ${D.words.length} शब्द
${D.clauses.length ? D.clauses.map(c => c[3].split(':')[0]).join(' · ') : "कारक और मेल"}`; }
    if (sc === 'bridge') { const p = M.bridgeU(M.U(s, 'bridge')), k = p.stage.filter(v => v > 0.5).length; return `${k ? M.BUILD[k - 1] : "नदी"}
जोड़ियाँ ${M.BRIDGE.between} फ़ुट दूर`; }
    if (sc === 'druids') return `druides · equites · plebes
${M.DRUIDS.years} वर्ष तक प्रशिक्षण`;
    return '';
  },
});
