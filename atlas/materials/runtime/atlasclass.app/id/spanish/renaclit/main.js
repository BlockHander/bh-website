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
      case 'map': { const p = M.mapU(M.U(s, 'map')), e = M.EVENTS.filter(x => x.y <= p.year).at(-1); return `${Math.floor(p.year)}\n${e ? e.what : "Granada jatuh pada 1492"}`; }
      case 'frame': { const p = M.frameU(M.U(s, 'frame')), m = M.MASTERS[Math.min(Math.floor(p.walk), 6)]; return p.letter > 0.5 ? "Lázaro → Vuestra Merced\n“relate el caso”" : `Tratado ${m.t}: ${m.who}
${m.where}`; }
      case 'bull': { const b = M.BLOWS[M.bullU(M.U(s, 'bull')).step]; return `${b.key}: ${b.who} → ${b.to}
pukulan ${M.BLOWS.indexOf(b) + 1} dari ${M.BLOWS.length}`; }
      case 'hunger': return M.hungerU(M.U(s, 'hunger')).cape > 0.5 ? `sang squire: ${M.SQUIRE_DAYS} hari tanpa makan
parecer ≠ ser` : `sang pastor: satu bawang
setiap ${M.ONION_DAYS} hari`;
      case 'summit': return "merah: nasib menurut ceritanya\nbiru: kehormatan menurut penilaian kita";
      case 'lake': { const k = Math.min(Math.floor(M.lakeU(M.U(s, 'lake')).goods), M.GOODS.length); return `plaza: ${M.CITY.salamancas} × Salamanca
barang disebut: ${k} dari ${M.GOODS.length}`; }
      case 'omens': { const p = M.omensU(M.U(s, 'omens')); return p.fall > 0.5 ? "Se ha perdido el pueblo mexica\n1521" : `presagio ${Math.max(1, Math.min(Math.floor(p.lit + 0.5), 8))} dari ${M.OMENS.length}`; }
      case 'sonnet': { const p = M.sonnetU(M.U(s, 'sonnet')); return `${Math.min(Math.round(p.count), M.SONNET.syl)} dari ${M.SONNET.syl} suku kata
ABBA ABBA CDE DCE`; }
      case 'venus': return `Botticelli, ${M.VENUS.year}
Garcilaso, Soneto XXIII`;
    }
    return '';
  },
});
