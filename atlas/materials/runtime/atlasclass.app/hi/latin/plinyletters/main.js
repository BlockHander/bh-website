// Chapter 3: Pliny's letters on ghosts, to Trajan and to Calpurnia, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n0 = n => n.toLocaleString('en-US');

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': return `बिथिनिया-पोंतस
प्लिनी राज्यपाल, ${M.GOVERNOR[0]}–${M.GOVERNOR[1]} ई.`;
      case 'africa': { const p = M.africaU(M.U(s, 'africa')), k = p.told.filter(t => t > 0.5).length; return `भविष्यवाणी: ${M.PROPHECY.length} में से ${k}
Facta sunt omnia`; }
      case 'house': { const p = M.houseU(M.U(s, 'house')); return p.dig > 0.5 ? "हड्डियाँ ज़ंजीरों में जकड़ी\nसार्वजनिक खर्च पर इकट्ठा कर दफ़नाई जाती हैं" : p.walk > 0.05 ? "वह धीमे कदमों से चला\nमानो ज़ंजीरों से भारी हो" : "लोहा टकराता है\nज़ंजीरें हिलती हैं"; }
      case 'hair': return "पड़े हुए बाल\nमिलते हैं";
      case 'aqueduct': return `निकोमीडिया: ${n0(M.NICO_TOTAL)} सेस्टर्स बर्बाद
सिनोपे: ${M.SINOPE_MILES}वें मील के पत्थर से पानी`;
      case 'ladder': return "विदेशी → अलेक्ज़ेंड्रियाई\n→ रोमन नागरिक";
      case 'letters': return `दिन में ${M.PER_DAY} पत्र तक
singulis vel etiam binis`;
    }
    return '';
  },
});
