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
      case 'rail': { const y = M.railYear(T('rail')); return `${yr(y)} · cerca de ${k(Math.round(M.trackAt(y) / 1000) * 1000)} milhas de ferrovia`; }
      case 'west': { const y = M.railYear(T('rail')); return `${yr(y)} · ${k(Math.round(M.trackAt(y) / 1000) * 1000)} milhas de ferrovia
gado para o norte até os terminais ferroviários · minas e cidades-surto`; }
      case 'bison': { const y = M.bisonYear(T('bison')), d = M.dawesYear(T('bison')), L = LIVE.bison ? LIVE.bison() : null;
        const herd = y < 1830 ? "30–60 milhões (estimativas)" : y >= M.BISON.y1 ? `cerca de 1,000 (contagem de ${M.BISON.y1})` : "em queda (não contados)";
        return `bisão, ${yr(y)}: ${herd}
loteamento, ${yr(d)}: ${pct(M.dawesKeep(T('bison')))} da reserva ainda em mãos indígenas${L ? ` (${L.left} de ${L.total} lotes)` : ''}`; }
      case 'south': { const u = M.cropU(T('south')); const st = u < 0.28 ? "cultivo de algodão" : u < 0.5 ? `colhidos: ${M.CROP.bales} fardos` : u < 0.65 ? `${M.CROP.bales * M.CROP.owner} fardos para o dono da terra (metade)` : u < 0.86 ? `${M.CROP.lien} fardos para o comerciante, pelo penhor` : "nada sobra: a dívida passa para a próxima safra";
        return `${st}
Luisiana: ${k(M.LA_REG[0][1])} eleitores negros (${M.LA_REG[0][0]}) → ${k(M.LA_REG[1][1])} (${M.LA_REG[1][0]})`; }
      case 'steel': return `${M.bessStep(T('steel'))}
aço dos EUA: ${(M.STEEL[0][1] / 1e6).toFixed(2)} → ${(M.STEEL[3][1] / 1e6).toFixed(2)} milhões de toneladas, ${M.STEEL[0][0]}–${M.STEEL[3][0]}`;
      case 'trust': { const y = M.stdYear(T('trust')); return `${yr(y)}: a Standard Oil refina cerca de ${pct(M.stdShare(y))} do petróleo dos EUA
Carnegie: um só dono, do minério aos trilhos`; }
      case 'labor': { const y = M.laborYear(T('labor')), st = M.latest(M.STRIKES, y); return `${yr(y)}${st && y < st.y + 2.2 ? ` · ${st.name}: ${st.why}\n${st.end}` : ''}`; }
      case 'immig': { const d = Math.min(4, Math.floor(M.immD(T('immig')))); return `${M.DECADES[d]}: ${k(M.IMM.total[d])} imigrantes
antigos ${k(M.oldN(d))} · novos ${k(M.newN(d))}`; }
      case 'chinese': { const d = M.chnDecade(T('chinese')); return `${M.CHN_DEC[d]}: da China ${k(M.CHN[d])} · do Japão ${k(M.JPN[d])}
Lei de Exclusão ${M.EXCL.y}; Hull House ${M.HULL}`; }
      case 'city': return `${M.cityStep(T('city'))}
universitários: ${k(M.COLLEGE[0][1])} (${M.COLLEGE[0][0]}) → ${k(M.COLLEGE[1][1])} (${M.COLLEGE[1][0]})`;
      case 'tenement': return `moradores: ${M.tenN(T('tenement'))} (${M.TEN.floors} andares × ${M.TEN.apts} apartamentos)
Riis, ${M.RIIS.y}: três quartos dos nova-iorquinos vivem em cortiços`;
      case 'world': { const y = M.govYear(T('world')), e = M.latest(M.GOV, y); return `${yr(y)}${e ? ` · ${e.what}` : ''}`; }
      case 'vote': { const v = LIVE.vote ? LIVE.vote() : { ev: { B: 0, M: 0 }, oz: 0 }; return `votos eleitorais: Bryan ${Math.round(v.ev.B)} · McKinley ${Math.round(v.ev.M)} (224 para vencer)
1 oz de ouro vs ${v.oz} oz de prata: equilibra perto de ${Math.round(M.MARKET_RATIO)}, não ${M.MINT_RATIO}`; }
      case 'time': { const y = M.tlYear(T('time')), e = M.latest(M.EVENTS, y); return `${yr(y)}${e ? ` · ${e.what}` : ''}`; }
      default: return '';
    }
  },
});
