// Chapter 5: Civil War and Reconstruction, 1844–1877, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pct = x => `${Math.round(x * 100)}%`;
const STILL = 19;   // the reduced-motion moment: mid-war on the cover, the Cession taken, Mexico City held, seven states out

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['cover', 'grow', 'mex', 'elec', 'war', 'eman', 'recon'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${Math.floor(y)}\n${M.phaseOf(y)}`; }
      case 'grow': { const y = M.growYear(c); return `${Math.floor(y)}
ditambahkan sejak 1844: ${M.sq(M.areaBy(y))}`; }
      case 'mex': { const d = M.mexDate(c); const b = [...M.MEX_BATTLES].reverse().find(x => d >= x.when); return `${M.mon(d)}${b ? `\nlatest: ${b.name}` : ''}`; }
      case 'bal': { const y = M.balYear(c), n = M.stateCount(y); return `${Math.floor(y)}
negara bagian bebas ${n.free} · negara bagian budak ${n.slave}
Senat ${2 * n.free} – ${2 * n.slave}`; }
      case 'sect': { const u = (c / M.SECT.run) % 1; if (u < 0.45) { const i = Math.min(4, Math.floor((u - 0.04) / 0.07)); const r = M.SHARES[Math.max(0, i)]; return `${r[0]}: Uni ${r[1]}% · Konfederasi ${r[2]}%`; }
        const y = Math.min(1877, Math.floor(1830 + 47 * M.smooth(0.45, 0.88, u))); return `${y}: ${M.IMMIG[y].toLocaleString('en-US')} imigran`; }
      case 'party': { const u = (c / M.PARTY.run) % 1, j = Math.max(0, Math.min(3, Math.floor((u - 0.05) / 0.17))), v = M.VOTES[j]; return `${v.year}: ${v.won} terpilih
${v.rows.map(r => `${r[1]} ${r[2]}%`).join(' · ')}`; }
      case 'elec': { const u = M.elecU(c); if (u < 0.44) return `6 November 1860
${M.CANDS.map(k => `${k.name} ${M.evOf(k.k)}`).join(' · ')}`;
        const d = M.secDate(u), n = M.CSA.filter(s => d >= M.SECEDE[s]).length; return `${M.mon(d)}
negara bagian yang memisahkan diri: ${n} dari ${M.CSA.length}`; }
      case 'war': { const d = M.warDate(c), b = [...M.BATTLES].reverse().find(x => d >= x.when); return `${M.mon(d)}${b ? `\nlatest: ${b.name}` : ''}`; }
      case 'eman': return `${M.mon(M.emanDate(c))}\n${M.stepOf(M.EMAN_STEPS, M.emanDate(c))}`;
      case 'recon': { const d = M.reconDate(c), st = M.CSA.map(s => M.reconStatus(s, d)); return `${M.mon(d)}
aturan militer ${st.filter(x => x === 'mil').length} · diterima kembali ${st.filter(x => x === 'readm').length} · direbut kembali ${st.filter(x => x === 'redeem').length}`; }
      case 'crop': { const y = M.cropYear(c), ph = M.cropPhase(c); return `tahun ${y + 1} · ${M.cropStep(c)}
utang pada perhitungan terakhir: $${Math.round(M.owedAfter(ph >= 0.95 ? y + 1 : y))}`; }
      case 'tl': return `${Math.min(M.TL.to, Math.floor(M.tlYear(c)))}`;
      default: return '';
    }
  },
});
