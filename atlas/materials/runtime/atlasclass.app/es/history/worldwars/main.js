// Period 7 (1890–1945): empire, war and depression, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: ['cover', 'lend', 'w98', 'migr', 'west', 'wwi', 'ww2', 'post'],
  buildWorld,
  // reduced motion: c = null, and each scene shows its chosen still moment (model.js runU)
  state: (clock, reduced) => ({ c: reduced ? null : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${Math.floor(Math.min(y, 1945))}: ${M.headline(y)}`; }
      case 'debate': { const u = M.debateU(c); return u < 0.6 ? "los argumentos, 1898–99" : `Senado, 6 de febrero de 1899: ${M.TREATY.yea} a favor, ${M.TREATY.nay} en contra (${M.TREATY_NEED} necesarios)`; }
      case 'war98': { const t = M.war98Date(c); return `${M.day(t)}\n${M.event98(t)}`; }
      case 'prog': { const y = M.progYear(c); return `${Math.floor(y)}   ${M.president(y)}`; }
      case 'wwi': { const t = M.wwiDate(c); return `${M.month(t)}: ${M.event14(t)}
La AEF zarpó hacia Francia ≈ ${n(Math.round(M.aef(t) / 1000) * 1000)}`; }
      case 'migr': return `${Math.floor(M.migrYear(c))}   unos ${(M.MIGR.first / 1e6).toFixed(1)} millones se mudaron al norte y al oeste, 1910–40`;
      case 'ford': return `1913: ${M.FORD.hours1913} h por chasis → 1914: ${M.FORD.mins1914} min
Modelo T $${M.FORD.price1908} (1908) → $${M.FORD.price1925} (1925)`;
      case 'quota': { const w = M.quotaW(c); return w < 0.5 ? `Ley de 1921: ${n(M.QUOTA_TOTAL.y1921)} lugares al año` : `Ley de 1924: ${n(M.QUOTA_TOTAL.y1924)} lugares al año`; }
      case 'dep': { const u = M.depU(c), y = Math.min(1941, Math.floor(1929 + 13 * (u < 0.88 ? M.lin(0.08, 0.8, u) : 1 - M.smooth(0.88, 0.995, u)))), r = M.UNEMP.find(x => x[0] === y); return `Dow: ${M.DOW[1][1]} (sept. de 1929) → ${M.DOW[9][1]} (julio de 1932)
${y}: desempleo ${r[1]}%`; }
      case 'nd': { const t = M.ndDate(c); let a = M.AGENCIES[0]; for (const x of M.AGENCIES) if (t >= x[0]) a = x; return `${M.month(t)}\n${a[1]}: ${a[3]}`; }
      case 'lend': { const t = M.lendDate(c); return `${M.month(t)}\n${M.law(t)}`; }
      case 'mob': { const y = Math.min(1945, Math.floor(M.mobYear(c))), r = M.PLANES.find(p => p[0] === y); return `${y}: ${n(r[1])} aviones militares construidos
${y >= 1942 ? `unos ${n(M.EO9066.n)} japoneses estadounidenses desplazados (1942)` : ''}`; }
      case 'ww2': { const t = M.ww2Date(c); return `${M.month(t)}\n${M.event39(t)}`; }
      case 'post': return `Carta de la ONU firmada el 26 de junio de 1945: ${M.UN.signed} naciones (${M.UN.founding} miembros fundadores)
El Senado la aprueba ${M.UN.senate.join('–')}`;
      case 'tl': { const y = M.tlYear(c); return `${Math.floor(Math.min(y, 1945))}   ${M.president(y)}`; }
      default: return '';
    }
  },
});
