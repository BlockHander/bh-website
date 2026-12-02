// Chapter 6 of US history: the Gilded Age (Period 6, 1865–1898), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, LIVE } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pct = x => `${Math.round(x * 100)}%`, k = n => M.thousands(n);
const yr = y => `${Math.floor(y + 1e-3)}`;

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['west'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, still: reduced }),
  readout(s, page) {
    const T = key => M.T(s, key);
    switch (page.scene) {
      case 'rail': { const y = M.railYear(T('rail')); return `${yr(y)} · unas ${k(Math.round(M.trackAt(y) / 1000) * 1000)} millas de ferrocarril`; }
      case 'west': { const y = M.railYear(T('rail')); return `${yr(y)} · ${k(Math.round(M.trackAt(y) / 1000) * 1000)} millas de ferrocarril
ganado hacia el norte hasta las estaciones del tren · minas y pueblos del auge`; }
      case 'bison': { const y = M.bisonYear(T('bison')), d = M.dawesYear(T('bison')), L = LIVE.bison ? LIVE.bison() : null;
        const herd = y < 1830 ? "30–60 millones (estimaciones)" : y >= M.BISON.y1 ? `unos 1,000 (conteo de ${M.BISON.y1})` : "en descenso (sin contar)";
        return `bisontes, ${yr(y)}: ${herd}
parcelación, ${yr(d)}: ${pct(M.dawesKeep(T('bison')))} de la reserva sigue en manos indígenas${L ? ` (${L.left} de ${L.total} parcelas)` : ''}`; }
      case 'south': { const u = M.cropU(T('south')); const st = u < 0.28 ? "cultivo de algodón" : u < 0.5 ? `recogidas: ${M.CROP.bales} pacas` : u < 0.65 ? `${M.CROP.bales * M.CROP.owner} pacas para el propietario de la tierra (la mitad)` : u < 0.86 ? `${M.CROP.lien} pacas para el comerciante por el gravamen` : "no queda nada: la deuda se arrastra";
        return `${st}
Luisiana: ${k(M.LA_REG[0][1])} votantes negros (${M.LA_REG[0][0]}) → ${k(M.LA_REG[1][1])} (${M.LA_REG[1][0]})`; }
      case 'steel': return `${M.bessStep(T('steel'))}
acero de EE. UU.: ${(M.STEEL[0][1] / 1e6).toFixed(2)} → ${(M.STEEL[3][1] / 1e6).toFixed(2)} millones de toneladas, ${M.STEEL[0][0]}–${M.STEEL[3][0]}`;
      case 'trust': { const y = M.stdYear(T('trust')); return `${yr(y)}: Standard Oil refina cerca de ${pct(M.stdShare(y))} del petróleo de EE. UU.
Carnegie: un solo dueño desde el mineral hasta los rieles`; }
      case 'labor': { const y = M.laborYear(T('labor')), st = M.latest(M.STRIKES, y); return `${yr(y)}${st && y < st.y + 2.2 ? ` · ${st.name}: ${st.why}\n${st.end}` : ''}`; }
      case 'immig': { const d = Math.min(4, Math.floor(M.immD(T('immig')))); return `${M.DECADES[d]}: ${k(M.IMM.total[d])} inmigrantes
antiguos ${k(M.oldN(d))} · nuevos ${k(M.newN(d))}`; }
      case 'chinese': { const d = M.chnDecade(T('chinese')); return `${M.CHN_DEC[d]}: de China ${k(M.CHN[d])} · de Japón ${k(M.JPN[d])}
Ley de Exclusión ${M.EXCL.y}; Hull House ${M.HULL}`; }
      case 'city': return `${M.cityStep(T('city'))}
estudiantes universitarios: ${k(M.COLLEGE[0][1])} (${M.COLLEGE[0][0]}) → ${k(M.COLLEGE[1][1])} (${M.COLLEGE[1][0]})`;
      case 'tenement': return `habitantes: ${M.tenN(T('tenement'))} (${M.TEN.floors} pisos × ${M.TEN.apts} apartamentos)
Riis, ${M.RIIS.y}: tres cuartas partes de los neoyorquinos viven en tenements`;
      case 'world': { const y = M.govYear(T('world')), e = M.latest(M.GOV, y); return `${yr(y)}${e ? ` · ${e.what}` : ''}`; }
      case 'vote': { const v = LIVE.vote ? LIVE.vote() : { ev: { B: 0, M: 0 }, oz: 0 }; return `votos electorales: Bryan ${Math.round(v.ev.B)} · McKinley ${Math.round(v.ev.M)} (224 para ganar)
1 oz de oro frente a ${v.oz} oz de plata: se equilibra cerca de ${Math.round(M.MARKET_RATIO)}, no de ${M.MINT_RATIO}`; }
      case 'time': { const y = M.tlYear(T('time')), e = M.latest(M.EVENTS, y); return `${yr(y)}${e ? ` · ${e.what}` : ''}`; }
      default: return '';
    }
  },
});
