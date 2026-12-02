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
      case 'rail': { const y = M.railYear(T('rail')); return `${yr(y)} · about ${k(Math.round(M.trackAt(y) / 1000) * 1000)} miles of railroad`; }
      case 'west': { const y = M.railYear(T('rail')); return `${yr(y)} · ${k(Math.round(M.trackAt(y) / 1000) * 1000)} miles of railroad\ncattle north to the railheads · mines and boomtowns`; }
      case 'bison': { const y = M.bisonYear(T('bison')), d = M.dawesYear(T('bison')), L = LIVE.bison ? LIVE.bison() : null;
        const herd = y < 1830 ? '30–60 million (estimates)' : y >= M.BISON.y1 ? `about 1,000 (${M.BISON.y1} count)` : 'falling (not counted)';
        return `bison, ${yr(y)}: ${herd}\nallotment, ${yr(d)}: ${pct(M.dawesKeep(T('bison')))} of the reservation still Indian-held${L ? ` (${L.left} of ${L.total} plots)` : ''}`; }
      case 'south': { const u = M.cropU(T('south')); const st = u < 0.28 ? 'cotton growing' : u < 0.5 ? `picked: ${M.CROP.bales} bales` : u < 0.65 ? `${M.CROP.bales * M.CROP.owner} bales to the landowner (half)` : u < 0.86 ? `${M.CROP.lien} bales to the merchant for the lien` : 'nothing left: the debt carries over';
        return `${st}\nLouisiana: ${k(M.LA_REG[0][1])} Black voters (${M.LA_REG[0][0]}) → ${k(M.LA_REG[1][1])} (${M.LA_REG[1][0]})`; }
      case 'steel': return `${M.bessStep(T('steel'))}\nU.S. steel: ${(M.STEEL[0][1] / 1e6).toFixed(2)} → ${(M.STEEL[3][1] / 1e6).toFixed(2)} million tons, ${M.STEEL[0][0]}–${M.STEEL[3][0]}`;
      case 'trust': { const y = M.stdYear(T('trust')); return `${yr(y)}: Standard Oil refines about ${pct(M.stdShare(y))} of U.S. oil\nCarnegie: one owner from ore to rails`; }
      case 'labor': { const y = M.laborYear(T('labor')), st = M.latest(M.STRIKES, y); return `${yr(y)}${st && y < st.y + 2.2 ? ` · ${st.name}: ${st.why}\n${st.end}` : ''}`; }
      case 'immig': { const d = Math.min(4, Math.floor(M.immD(T('immig')))); return `${M.DECADES[d]}: ${k(M.IMM.total[d])} immigrants\nold ${k(M.oldN(d))} · new ${k(M.newN(d))}`; }
      case 'chinese': { const d = M.chnDecade(T('chinese')); return `${M.CHN_DEC[d]}: from China ${k(M.CHN[d])} · from Japan ${k(M.JPN[d])}\nExclusion Act ${M.EXCL.y}; Hull House ${M.HULL}`; }
      case 'city': return `${M.cityStep(T('city'))}\ncollege students: ${k(M.COLLEGE[0][1])} (${M.COLLEGE[0][0]}) → ${k(M.COLLEGE[1][1])} (${M.COLLEGE[1][0]})`;
      case 'tenement': return `residents: ${M.tenN(T('tenement'))} (${M.TEN.floors} floors × ${M.TEN.apts} apartments)\nRiis, ${M.RIIS.y}: three-fourths of New Yorkers live in tenements`;
      case 'world': { const y = M.govYear(T('world')), e = M.latest(M.GOV, y); return `${yr(y)}${e ? ` · ${e.what}` : ''}`; }
      case 'vote': { const v = LIVE.vote ? LIVE.vote() : { ev: { B: 0, M: 0 }, oz: 0 }; return `electoral votes: Bryan ${Math.round(v.ev.B)} · McKinley ${Math.round(v.ev.M)} (224 to win)\n1 oz gold vs ${v.oz} oz silver: balances near ${Math.round(M.MARKET_RATIO)}, not ${M.MINT_RATIO}`; }
      case 'time': { const y = M.tlYear(T('time')), e = M.latest(M.EVENTS, y); return `${yr(y)}${e ? ` · ${e.what}` : ''}`; }
      default: return '';
    }
  },
});
