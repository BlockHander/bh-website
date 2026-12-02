// Chapter 9 of AP World History: globalization, c. 1900–present (Unit 9), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const Y = y => Math.floor(y);
const last = (list, y) => { let k = null; for (const r of list) if (r.y <= y) k = r; return k; };

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 25 : clock }),   // every run is 30 s; at 25 every scene holds at its last year
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c), l = last(M.LINKS, y); return `${Y(y)}   população mundial ${M.at(M.POP, y).toFixed(2)} bi${l ? `
último elo: ${l.name}, ${l.y}` : ''}`; }
      case 'tech': { const y = M.yieldYear(c); return `através do Atlântico: ${M.CROSS.map(r => `${r.who.split(' ').pop()} ${r.h} h`).join(' · ')}
rendimento de cereais ${Y(y)}: ${M.at(M.YIELD, y).toFixed(2)} t por hectare`; }
      case 'health': { const y = M.healthYear(c); return `${Y(y)}   expectativa de vida ${M.at(M.LIFE, y).toFixed(1)} anos
crianças que morrem antes dos cinco anos: ${M.at(M.CHILD, y).toFixed(1)}%`; }
      case 'env': { const y = M.envYear(c); return `${Y(y)}   CO₂ emitido ${M.at(M.CO2, y).toFixed(1)} bilhões de t por ano
no ar ${Math.round(M.at(M.PPM, y))} ppm (cerca de ${M.PREIND} antes da indústria)`; }
      case 'econ': { const y = M.econYear(c), l = last(M.LIBERAL, y); return `${Y(y)}   comércio ${M.at(M.TRADE, y).toFixed(0)}% da produção mundial${l ? `
voltou-se para o mercado: ${l.country === 'USA' ? "Estados Unidos" : l.country}, ${l.y} (${l.who})` : ''}`; }
      case 'rights': { const y = M.sufYear(c); return `${Y(y)}   sufrágio universal: ${M.sufCount(y)} de ${M.sufLands} países e territórios no mapa`; }
      case 'culture': { const y = M.cupYear(c), k = M.cupNow(y); return `${Y(y)}${k ? `   Copa do Mundo ${k[0]}: ${M.CUP_HOST[k[0]] || k[1][0]}` : ''}`; }
      case 'resist': { const y = M.resYear(c), p = last(M.PROTESTS, y); return `${Y(y)}${p ? `   ${p.name}, ${p.y}\n${p.what}` : ''}`; }
      case 'inst': { const y = M.unYear(c); return `${Y(y)}   membros das Nações Unidas: ${M.unAt(y) || '—'}`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Y(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
