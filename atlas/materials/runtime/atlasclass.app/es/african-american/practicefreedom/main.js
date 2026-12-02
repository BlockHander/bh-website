// Chapter 3 of AP African American Studies: the practice of freedom, 1865–1940s, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['unia'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 22.5 : clock }),   // every run is 30 s: three quarters through, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'amend': { const y = M.amYear(c), a = M.amNow(y), s = M.sitting(y); return `${Math.floor(y)}${a ? ` · Enmienda ${a.n} (${a.y}): ${a.short}` : ''}
en el Congreso (de ellos): ${s.length ? s.map(l => l.name).join(', ') : 'none'}`; }
      case 'labor': return `un año hipotético: ${M.CROP.bales} pacas × $${M.CROP.price} = $${M.cropValue}; la mitad para el dueño
$${M.cropperGets} frente a una cuenta de $${M.CROP.bill} · deuda: $${M.debtNow(c)}`;
      case 'nadir': { const s = M.shown(c); return `Luisiana, votantes negros inscritos
${s.map(([y, v]) => `${y}: ${n(v)}`).join(' · ')}`; }
      case 'color': { const s = M.sideNow(c); return `${s.who} (${s.where})\n${s.how}`; }
      case 'inst': { const y = M.inYear(c), e = M.instNow(y); return `${Math.floor(y)}${e ? `\n${e.y}: ${e.name}` : ''}`; }
      case 'harlem': { const f = M.formNow(c); return `${f.name}: ${f.who}\n${f.what}`; }
      case 'school': { const y = M.shYear(c), e = M.shelfNow(y); return `${Math.floor(y)}${e ? `\n${e.y}: ${e.name}` : ''}`; }
      case 'migr': { const y = M.mgYear(c); return `${Math.floor(y)}: ${M.southShare(y).toFixed(1)}% de los estadounidenses negros en el Sur
${M.CITIES.map(k => `${k.name} ${n(M.cityPop(k, Math.min(y, 1930)))}`).join(' · ')}${y > 1930 ? ' (1930)' : ''}`; }
      case 'unia': return `UNIA: Kingston ${M.UNIA.founded}, Nueva York ${M.UNIA.ny}
Black Star Line ${M.UNIA.blackStar}; Negro World en más de ${M.UNIA.countries} países`;
      default: return '';
    }
  },
});
