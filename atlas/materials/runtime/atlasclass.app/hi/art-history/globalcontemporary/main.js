// Unit 10 of AP Art History: global contemporary art, 1980 CE to the present, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n0 = n => n.toLocaleString('en-US');
startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${Math.floor(M.mapYear(u))}
हर कृति अपने कलाकार की जन्मभूमि पर`;
      case 'horn': return `${M.HORN.panels} पटल, ${M.HORN.in[0]} × ${M.HORN.in[1]} in
ऐक्रेलिक और ऑयलस्टिक`;
      case 'andro': return `${M.ANDRO.in.join(' × ')} in
बोरे का कपड़ा, रेज़िन, लकड़ी`;
      case 'louvre': return `${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} in
${M.LOUVRE.quilts} में से रज़ाई 1`;
      case 'paik': return `लगभग ${M.PAIK.tvs} सेट
लगभग ${M.PAIK.neonFt} ft नियॉन`;
      case 'stadia': return `${M.STADIA.in[0]} × ${M.STADIA.in[1]} in
स्याही और ऐक्रेलिक`;
      case 'wall': return `नाम ${M.namesYear(u)} तक पहुँचते हैं
${M.VVM.from} → ${M.VVM.to}, शीर्ष से शीर्ष तक`;
      case 'trees': return "कागज़ पर स्याही\nगीले पर गीला";
      case 'book': return `लगभग ${n0(M.BOOK.chars)} गढ़े हुए अक्षर
कोई भी पढ़ा नहीं जा सकता`;
      case 'sherman': return `${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} cm
हिस्ट्री पोर्ट्रेट्स, ${M.SHERMAN.series.join('–')}`;
      case 'earth': return `${M.EARTH.panels} पटल
${M.EARTH.sold} में बिके: A$${M.EARTH.price}`;
      case 'bilbao': return `${M.BILBAO.opened} में खुला
लगभग ${M.BILBAO.sheets.toLocaleString('en-US')} टाइटेनियम चादरें`;
      case 'pure': return `${M.PURE.musicians} संगीतकार
काँच पर फ़ोटोग्राफ़`;
      case 'darky': return `लगभग ${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} ft
कटा कागज़ और प्रक्षेपण`;
      case 'shib': return `${M.SHIB.m} m लंबी
${M.fillU(u) > 0.5 ? "भरी गई: एक निशान बचा है" : 'open'}`;
      case 'maxxi': return `लगभग ${n0(M.MAXXI.m2)} m²
स्टर्लिंग पुरस्कार ${M.MAXXI.prize}`;
      case 'seeds': return `${M.SEEDS.n / 1e6} मिलियन बीज
${n0(M.SEEDS.artisans)} से अधिक कारीगर`;
      case 'panther': return `${M.PANTHER.in.join(' × ')} in
${M.PANTHER.edition} की शृंखला`;
      case 'trade': return "कोलंबस की पंचशताब्दी\nतेल-रंग और कोलाज";
      case 'neshat': return "फ़ोटोग्राफ़ पर स्याही\nदाएँ से बाएँ लिखा";
      case 'barber': return "हार्टफ़र्ड की एक नाई की दुकान\nस्क्रीन: रोते हुए पुरुष";
      case 'pisupo': return "नमकीन गोश्त के डिब्बे\nवास्तविक आकार";
      case 'wolf': return `${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} cm
स्याही और ग्रेफ़ाइट`;
      case 'swing': return `फ्रागोनार्ड के बाद, ${M.SWING.fragonard}
डच वैक्स प्रिंट सूती कपड़ा`;
      case 'cloth': return `${M.ANATSUI.size}
एल्युमिनियम और ताँबे का तार`;
      case 'mantra': return "माइलर पर कोलाज\nपत्रिकाओं की कतरनें, रंग";
      case 'gates': return `${n0(M.GATES.n)} द्वार, ${M.GATES.miles} मील
${M.GATES.days} दिन, 2005`;
      case 'crossing': return u > 0.5 && u < 0.97 ? "दूसरा पक्ष: आग" : "पहला पक्ष: पानी";
    }
    return '';
  },
});
