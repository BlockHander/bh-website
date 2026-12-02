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
      case 'debate': { const u = M.debateU(c); return u < 0.6 ? "os argumentos, 1898–99" : `Senado, 6 de fevereiro de 1899: ${M.TREATY.yea} sim, ${M.TREATY.nay} não (${M.TREATY_NEED} necessários)`; }
      case 'war98': { const t = M.war98Date(c); return `${M.day(t)}\n${M.event98(t)}`; }
      case 'prog': { const y = M.progYear(c); return `${Math.floor(y)}   ${M.president(y)}`; }
      case 'wwi': { const t = M.wwiDate(c); return `${M.month(t)}: ${M.event14(t)}
A AEF partiu para a França ≈ ${n(Math.round(M.aef(t) / 1000) * 1000)}`; }
      case 'migr': return `${Math.floor(M.migrYear(c))}   cerca de ${(M.MIGR.first / 1e6).toFixed(1)} milhões migraram para o norte e o oeste, 1910–40`;
      case 'ford': return `1913: ${M.FORD.hours1913} h por chassi → 1914: ${M.FORD.mins1914} min
Modelo T $${M.FORD.price1908} (1908) → $${M.FORD.price1925} (1925)`;
      case 'quota': { const w = M.quotaW(c); return w < 0.5 ? `Lei de 1921: ${n(M.QUOTA_TOTAL.y1921)} vagas por ano` : `Lei de 1924: ${n(M.QUOTA_TOTAL.y1924)} vagas por ano`; }
      case 'dep': { const u = M.depU(c), y = Math.min(1941, Math.floor(1929 + 13 * (u < 0.88 ? M.lin(0.08, 0.8, u) : 1 - M.smooth(0.88, 0.995, u)))), r = M.UNEMP.find(x => x[0] === y); return `Dow: ${M.DOW[1][1]} (set. de 1929) → ${M.DOW[9][1]} (jul. de 1932)
${y}: desemprego ${r[1]}%`; }
      case 'nd': { const t = M.ndDate(c); let a = M.AGENCIES[0]; for (const x of M.AGENCIES) if (t >= x[0]) a = x; return `${M.month(t)}\n${a[1]}: ${a[3]}`; }
      case 'lend': { const t = M.lendDate(c); return `${M.month(t)}\n${M.law(t)}`; }
      case 'mob': { const y = Math.min(1945, Math.floor(M.mobYear(c))), r = M.PLANES.find(p => p[0] === y); return `${y}: ${n(r[1])} aviões militares construídos
${y >= 1942 ? `cerca de ${n(M.EO9066.n)} nipo-americanos removidos (1942)` : ''}`; }
      case 'ww2': { const t = M.ww2Date(c); return `${M.month(t)}\n${M.event39(t)}`; }
      case 'post': return `Carta da ONU assinada em 26 de junho de 1945: ${M.UN.signed} nações (${M.UN.founding} membros fundadores)
O Senado a aprova ${M.UN.senate.join('–')}`;
      case 'tl': { const y = M.tlYear(c); return `${Math.floor(Math.min(y, 1945))}   ${M.president(y)}`; }
      default: return '';
    }
  },
});
