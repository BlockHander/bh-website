// Chapter 6 of AP Spanish Literature and Culture: teatro y poesía del siglo XX (Unit 6), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const y = M.mapYear(M.U(s, 'map')), w = [...M.WORKS].reverse().find(x => x.year <= y); return `${Math.round(y)}\n${w ? `${w.who.split(' ').at(-1)}, ${w.year}` : "सदी शुरू होती है"}`; }
      case 'house': { const p = M.houseU(M.U(s, 'house')); return `शोक के ${M.MOURNING_YEARS} साल
अदेला: ${p.go > 0.5 ? "दरवाज़े पर" : 'inside'}`; }
      case 'dog': { const f = M.dogU(M.U(s, 'dog')).fall; return `${M.ACTORS} अभिनेता, हर भूमिका
आदमी: ${f > 0.8 ? "एक कुत्ता" : f > 0.3 ? "कुत्ता बनना" : "एक आदमी"}`; }
      case 'road': { const p = M.roadU(M.U(s, 'road')); return p.led > 0.05 ? "“entre los cinco tricornios”\nजेल की ओर" : p.guards > 0.3 ? "एल्म\n“codo con codo”" : "“va a Sevilla a ver los toros”\nआज़ाद"; }
      case 'meter': { const p = M.meterU(M.U(s, 'meter')); return `8 अक्षर में से ${Math.min(Math.floor(p.count), 8)}
असोनेंस ${M.ASSONANCE}${p.ties > 0.5 ? " हर सम पंक्ति पर" : ''}`; }
      case 'city': return "मुक्त छंद, पुनरावृत्ति\n“Sucede que …”";
      case 'abuelos': { const p = M.abuelosU(M.U(s, 'abuelos')), k = Math.min(Math.floor(p.climb), M.STEPS.length - 1); return `गिएन ${M.WORKS[2].year}: दो दादा
मोरेहोन ${M.WORKS[7].year}: ${M.STEPS[k]}`; }
      case 'mirror': return "desdoblamiento\n“yo” बनाम “tú”";
      case 'tear': { const p = M.tearU(M.U(s, 'tear')); return p.weigh > 0.3 ? "“Dolor de siglos”\n“Todo su peso”" : "11 · 11 · 11 · 5\nएक आँसू"; }
      case 'explain': { const p = M.explainU(M.U(s, 'explain')); return p.theme > 0.5 ? "सुराग → काल → विषय\nलोर्का, 1928" : `${M.CLUES} सुरागों में से ${Math.min(Math.floor(p.go), M.CLUES)}`; }
    }
    return '';
  },
});
