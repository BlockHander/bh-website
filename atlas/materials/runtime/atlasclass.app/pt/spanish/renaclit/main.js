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
      case 'map': { const p = M.mapU(M.U(s, 'map')), e = M.EVENTS.filter(x => x.y <= p.year).at(-1); return `${Math.floor(p.year)}\n${e ? e.what : "Granada cai em 1492"}`; }
      case 'frame': { const p = M.frameU(M.U(s, 'frame')), m = M.MASTERS[Math.min(Math.floor(p.walk), 6)]; return p.letter > 0.5 ? "Lázaro → Vuestra Merced\n“relate el caso”" : `Tratado ${m.t}: ${m.who}
${m.where}`; }
      case 'bull': { const b = M.BLOWS[M.bullU(M.U(s, 'bull')).step]; return `${b.key}: ${b.who} → ${b.to}
golpe ${M.BLOWS.indexOf(b) + 1} de ${M.BLOWS.length}`; }
      case 'hunger': return M.hungerU(M.U(s, 'hunger')).cape > 0.5 ? `el escudero: ${M.SQUIRE_DAYS} dias sem comer
parecer ≠ ser` : `el clérigo: uma cebola
a cada ${M.ONION_DAYS} dias`;
      case 'summit': return "vermelho: a fortuna como ele a conta\nazul: a honra como nós a julgamos";
      case 'lake': { const k = Math.min(Math.floor(M.lakeU(M.U(s, 'lake')).goods), M.GOODS.length); return `praça: ${M.CITY.salamancas} × Salamanca
mercadorias listadas: ${k} de ${M.GOODS.length}`; }
      case 'omens': { const p = M.omensU(M.U(s, 'omens')); return p.fall > 0.5 ? "Se ha perdido el pueblo mexica\n1521" : `presagio ${Math.max(1, Math.min(Math.floor(p.lit + 0.5), 8))} de ${M.OMENS.length}`; }
      case 'sonnet': { const p = M.sonnetU(M.U(s, 'sonnet')); return `${Math.min(Math.round(p.count), M.SONNET.syl)} de ${M.SONNET.syl} sílabas
ABBA ABBA CDE DCE`; }
      case 'venus': return `Botticelli, ${M.VENUS.year}
Garcilaso, Soneto XXIII`;
    }
    return '';
  },
});
