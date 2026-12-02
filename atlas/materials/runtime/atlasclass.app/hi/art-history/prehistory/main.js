// Unit 1 of AP Art History: global prehistory, 30,000–500 BCE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${M.fmtYear(M.mapYear(u))}
लघुगणकीय पैमाना: वर्तमान से पहले के वर्ष`;
      case 'strata': return `${M.SLABS} चित्रित पट्टिकाएँ
परत की तिथि ${M.STRATA[2].bp}`;
      case 'ambum': return `ग्रेवैक, लगभग ${M.AMBUM.cm} cm
लगभग 1500 ई.पू.`;
      case 'tlatilco': return "मिट्टी का बर्तन, हाथ से बना\n1200–900 ई.पू.";
      case 'sacrum': return "एक विलुप्त ऊँट-कुल के पशु की हड्डी\n14,000–7000 ई.पू.";
      case 'tassili': { const y = M.saharaYear(u); return `${M.fmtYear(y)}\n${M.wetness(y) > 0.5 ? "हरा सहारा" : 'desert'}`; }
      case 'beaker': return `${M.BEAKER.h} cm ऊँचा, ${M.BEAKER.d} cm चौड़ा
4200–3500 ई.पू.`;
      case 'stele': return "बलुआ पत्थर\nचौथी सहस्राब्दी ई.पू.";
      case 'cong': return `जेड: मोह्स ${M.CONG.mohsJade}
लोहा: मोह्स ${M.CONG.mohsIron}`;
      case 'lapita': return `${M.fmtYear(M.lapYear(u))}
${M.LAPITA.length} में से ${M.LAPITA.filter(p => p.y <= M.lapYear(u)).length} स्थानों तक पहुँचे`;
      case 'lascaux': return `सबसे बड़ा ऑरॉक्स (aurochs) लगभग ${M.LASCAUX.bull} m
15,000–13,000 ई.पू.`;
      case 'henge': return `${M.monthOf(u)}: ${Math.round(M.sunBearing(u))}° पर सूर्योदय
धुरी ${M.HENGE.axis}°`;
    }
    return '';
  },
});
