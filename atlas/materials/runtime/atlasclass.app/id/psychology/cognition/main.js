// Chapter 2: cognition, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'stores': return `${M.STORE.n} stimulus → ${M.STORE_ATT} diperhatikan → ${M.STORE_LTM} disandikan
ilustrasi model multi-penyimpanan`;
      case 'gestalt': { const g = M.GESTALT[M.part(s, 'gestalt', 4).k]; return `${g.name}
${M.GRID * M.GRID} cakram identik`; }
      case 'attend': return `operan terhitung: ${M.passCount(M.U(s, 'attend'))}
gorila disadari sekitar separuh orang`;
      case 'depth': { const d = M.depthD(M.U(s, 'depth')); return `jarak ${d.toFixed(1)} satuan
konvergensi ${M.convergence(d).toFixed(0)}°`; }
      case 'proto': { const p = M.PROBES[M.part(s, 'proto', 3).k]; return `apakah ${p.name} termasuk burung?
${p.yes ? 'yes, ' : ''}${p.speed}`; }
      case 'search': { const p = M.part(s, 'search', 2); return `${p.k ? 'heuristic' : 'algorithm'}: ${M.searchOpen(p.k, p.u)} pengecekan
dari ${M.SEARCH.n} kemungkinan`; }
      case 'coins': { const n = M.flipsLanded(M.U(s, 'coins')); return `${n ? `run: ${M.runOf(n)} ${M.FLIPS[n - 1] === 'H' ? 'heads' : 'tails'}` : 'flipping'}
lemparan berikutnya: ${pc(M.P_HEADS)} kepala`; }
      case 'wm': return `eksekutif pusat → ${M.WM[M.part(s, 'wm', 2).k].name.toLowerCase()}
${M.WM[M.part(s, 'wm', 2).k].text}`;
      case 'chunk': return M.chunkW(M.U(s, 'chunk')) < 0.5 ? `${M.LETTERS.length} huruf
rentang ${M.MILLER.span} ± ${M.MILLER.pm}` : `${M.CHUNKS.length} potongan
rentang ${M.MILLER.span} ± ${M.MILLER.pm}`;
      case 'serial': return M.serialU(M.U(s, 'serial')).late > 0.5 ? "setelah jeda: efek kebaruan hilang\ndata hipotetis" : "diingat seketika: primasi dan kebaruan\ndata hipotetis";
      case 'decay': { const t = M.decayT(M.U(s, 'decay')); return `jeda ${t.toFixed(1)} detik, pengulangan dihalangi
diingat ${Math.round(M.recallAt(t))}% (ilustrasi)`; }
      case 'context': return `tempat sama: ${M.CTX.filter(c => c.learn === c.test).map(c => c.words).join(', ')} kata
tempat berbeda: ${M.CTX.filter(c => c.learn !== c.test).map(c => c.words).join(', ')} (hipotetis)`;
      case 'forget': { const k = M.ebbShown(M.U(s, 'forget')); return k ? `setelah ${M.EBB_T[k - 1]}: ${M.EBB[k - 1][1]}% penghematan
Ebbinghaus, 1885` : "penghematan saat belajar ulang\nEbbinghaus, 1885"; }
      case 'interfere': { const g = M.INTERFERE[M.part(s, 'interfere', 2).k]; return `${g.name}\n${g.text}`; }
      case 'loftus': return `melihat pecahan kaca (padahal tidak ada)
${M.GLASS.map(g => `${g.verb}: ${g.yes}/${g.n}`).join(' · ')}`;
      case 'g': return "setiap skor = g + s\nsebuah ilustrasi";
      case 'normal': { const b = M.BANDS[M.part(s, 'normal', 3).k]; return `${M.IQ.mean - b.k * M.IQ.sd}–${M.IQ.mean + b.k * M.IQ.sd}: ${b.pct}% skor
rerata ${M.IQ.mean}, SD ${M.IQ.sd}`; }
      case 'target': return "berdekatan: reliabel\ntepat di sasaran: valid";
    }
    return '';
  },
});
