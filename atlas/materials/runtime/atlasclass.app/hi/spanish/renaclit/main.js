// Chapter 2: El siglo XVI, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const p = M.mapU(M.U(s, 'map')), e = M.EVENTS.filter(x => x.y <= p.year).at(-1); return `${Math.floor(p.year)}\n${e ? e.what : "ग्रेनाडा 1492 में गिरता है"}`; }
      case 'frame': { const p = M.frameU(M.U(s, 'frame')), m = M.MASTERS[Math.min(Math.floor(p.walk), 6)]; return p.letter > 0.5 ? "Lázaro → Vuestra Merced\n“relate el caso”" : `Tratado ${m.t}: ${m.who}
${m.where}`; }
      case 'bull': { const b = M.BLOWS[M.bullU(M.U(s, 'bull')).step]; return `${b.key}: ${b.who} → ${b.to}
प्रहार ${M.BLOWS.indexOf(b) + 1}, कुल ${M.BLOWS.length} में से`; }
      case 'hunger': return M.hungerU(M.U(s, 'hunger')).cape > 0.5 ? `escudero: ${M.SQUIRE_DAYS} दिन भूखा
parecer ≠ ser` : `पादरी: एक प्याज़
हर ${M.ONION_DAYS} दिन`;
      case 'summit': return "लाल: क़िस्मत जैसी वह सुनाता है\nनीला: इज़्ज़त जैसी हम आँकते हैं";
      case 'lake': { const k = Math.min(Math.floor(M.lakeU(M.U(s, 'lake')).goods), M.GOODS.length); return `चौक: ${M.CITY.salamancas} × सलामांका
गिनाया सामान: ${M.GOODS.length} में से ${k}`; }
      case 'omens': { const p = M.omensU(M.U(s, 'omens')); return p.fall > 0.5 ? "Se ha perdido el pueblo mexica\n1521" : `presagio ${Math.max(1, Math.min(Math.floor(p.lit + 0.5), 8))}, कुल ${M.OMENS.length} में से`; }
      case 'sonnet': { const p = M.sonnetU(M.U(s, 'sonnet')); return `${M.SONNET.syl} में से ${Math.min(Math.round(p.count), M.SONNET.syl)} अक्षर
ABBA ABBA CDE DCE`; }
      case 'venus': return `Botticelli, ${M.VENUS.year}
Garcilaso, Soneto XXIII`;
    }
    return '';
  },
});
