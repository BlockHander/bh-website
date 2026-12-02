// Chapter 2: Colonial America, 1607–1754, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const fmt = n => Math.round(n).toLocaleString('en-US');
const yr = y => Math.round(y);

startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 13,   // open on the map in the 1730s
  lookKeys: [],
  buildWorld,
  // the still: the map at 1754, every colony founded; the other scenes at the same moment of their runs
  state: (clock, reduced) => ({ c: reduced ? 18.4 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${yr(y)}
Penjajah tanah besar British ≈ ${fmt(M.popAt(y))}`; }
      case 'settle': return `Orang Eropah di New France, k. ${M.RIVALS.newFranceYear} ≈ ${fmt(M.RIVALS.newFrance)}
di koloni tanah besar British, ${M.POP[M.POP.length - 1][0]}: ${fmt(M.POP_1750)}`;
      case 'regions': { const y = M.regionYear(c), last = M.COLONIES.filter(k => k[2] <= y).pop(); return `${yr(y)} · koloni ditubuhkan: ${M.foundedBy(y)} daripada ${M.COLONIES.length}${last ? `
terkini: ${last[1]}, ${last[2]}` : ''}`; }
      case 'trade': return `Kapal Middle Passage: ${Math.round(M.tradeU(c, 1) * 100)}% perjalanan
Akta Navigasi: ${M.ACTS.slice(0, 5).map(a => a[0]).join(' · ')}`;
      case 'meet': { const y = M.meetYear(c), a = M.activeEvent(y); return `${yr(y)}${a ? ` · ${a[0]}` : ''}${a ? `\n${a[7]}` : ''}`; }
      case 'slave': { const y = M.slaveYear(c), f = k => M.share(k, y).toFixed(1); return `${yr(y)} · Bahagian penduduk kulit hitam
Selatan ${f('south')}%   Tengah ${f('mid')}%   New England ${f('ne')}%`; }
      case 'culture': return `pendengar ≈ ${fmt(M.crowdAt(c) / M.AWAKE.crowd * M.AWAKE.heard)} (Franklin: lebih ${fmt(M.AWAKE.heard)})`;
      case 'line': { const y = M.lineYear(c); return `${yr(y)}${y >= 1610 ? ` · ${fmt(M.popAt(y))} orang di koloni tanah besar British` : ''}`; }
      default: return '';
    }
  },
});
