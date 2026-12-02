// Chapter 5 of AP World History: Revolutions, c. 1750–1900, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${x.toFixed(1)}%`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['rev', 'net'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 25.5 : clock }),   // every run is 30 s: 0.85 of each, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'atl': { const y = M.atlYear(c), e = M.eventAt(y, ['rev']); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'revs': { const y = M.atlYear(c), r = M.revAt(y); return `${Math.round(y)}${r ? `\n${r.name}, ${r.y}: ${r.text}` : ''}`; }
      case 'books': { const y = M.bookYear(c), b = M.bookNow(y); return `${Math.round(y)}${b ? `\n${b.who}, ${b.title} (${b.y})\n${b.idea}` : ''}`; }
      case 'engine': { const r = M.coalShown(c); return `${M.ENGINE.strokes / M.RUN * 60} golpes por minuto (mostrado)
${r ? `Carvão britânico, ${r[0]}: cerca de ${r[1]} milhões de toneladas` : ' '}`; }
      case 'world': { const y = M.shareYear(c); return `${Math.round(y)}: parcela da produção industrial mundial
Grã-Bretanha ${pc(M.shareAt('uk', y))} · EUA ${pc(M.shareAt('usa', y))}
China ${pc(M.shareAt('china', y))} · Índia ${pc(M.shareAt('india', y))}`; }
      case 'net': { const y = M.netYear(c), r = M.routeNow(y); return `${Math.round(y)}${r ? `\n${r.y}: ${r.name}` : ''}`; }
      case 'state': { const y = M.stateYear(c); return `${Math.round(y)}\n${y < M.EGYPT.to + 1 && y >= M.EGYPT.from ? "Egito: as fábricas estatais de Muhammad Ali" : y >= M.MEIJI.y ? "Japão: o Estado Meiji se industrializa" : ' '}${y >= M.WITTE.transsib ? `
Transsiberiana: ${Math.round(100 * M.transsibU(y))}% construída` : ''}`; }
      case 'capital': return "capital: acionistas → bolsa → companhia\nretorno: dividendos de volta aos acionistas";
      case 'labor': { const y = M.labYear(c), h = M.hoursAt(y); return `${Math.round(y)}: jornada semanal legal para jovens de 13 a 18 anos, ${h ? `${h} hours` : "sem limite"}
${M.strikeOut(c) > 0.5 ? "os trabalhadores estão em greve" : "a fábrica está funcionando"}`; }
      case 'city': { const y = M.cityYear(c); return `${Math.round(y)}: Manchester, cerca de ${Math.round(M.manchAt(y))}.000 habitantes`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
