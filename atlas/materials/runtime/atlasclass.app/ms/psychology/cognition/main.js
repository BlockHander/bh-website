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
      case 'stores': return `${M.STORE.n} rangsangan → ${M.STORE_ATT} diberi perhatian → ${M.STORE_LTM} dikodkan
ilustrasi model pelbagai stor`;
      case 'gestalt': { const g = M.GESTALT[M.part(s, 'gestalt', 4).k]; return `${g.name}
${M.GRID * M.GRID} cakera yang serupa`; }
      case 'attend': return `hantaran dikira: ${M.passCount(M.U(s, 'attend'))}
gorila disedari oleh kira-kira separuh`;
      case 'depth': { const d = M.depthD(M.U(s, 'depth')); return `jarak ${d.toFixed(1)} unit
penumpuan ${M.convergence(d).toFixed(0)}°`; }
      case 'proto': { const p = M.PROBES[M.part(s, 'proto', 3).k]; return `adakah ${p.name} seekor burung?
${p.yes ? 'yes, ' : ''}${p.speed}`; }
      case 'search': { const p = M.part(s, 'search', 2); return `${p.k ? 'heuristic' : 'algorithm'}: ${M.searchOpen(p.k, p.u)} semakan
daripada ${M.SEARCH.n} kemungkinan`; }
      case 'coins': { const n = M.flipsLanded(M.U(s, 'coins')); return `${n ? `run: ${M.runOf(n)} ${M.FLIPS[n - 1] === 'H' ? 'heads' : 'tails'}` : 'flipping'}
lambungan seterusnya: ${pc(M.P_HEADS)} kepala`; }
      case 'wm': return `eksekutif pusat → ${M.WM[M.part(s, 'wm', 2).k].name.toLowerCase()}
${M.WM[M.part(s, 'wm', 2).k].text}`;
      case 'chunk': return M.chunkW(M.U(s, 'chunk')) < 0.5 ? `${M.LETTERS.length} huruf
span ${M.MILLER.span} ± ${M.MILLER.pm}` : `${M.CHUNKS.length} ketulan
span ${M.MILLER.span} ± ${M.MILLER.pm}`;
      case 'serial': return M.serialU(M.U(s, 'serial')).late > 0.5 ? "selepas tangguhan: kesan kebaruan hilang\ndata hipotesis" : "diingat serta-merta: kesan keutamaan dan kebaruan\ndata hipotesis";
      case 'decay': { const t = M.decayT(M.U(s, 'decay')); return `tangguhan ${t.toFixed(1)} s, ulangan disekat
diingat ${Math.round(M.recallAt(t))}% (ilustrasi)`; }
      case 'context': return `tempat sama: ${M.CTX.filter(c => c.learn === c.test).map(c => c.words).join(', ')} perkataan
tempat berbeza: ${M.CTX.filter(c => c.learn !== c.test).map(c => c.words).join(', ')} (hipotesis)`;
      case 'forget': { const k = M.ebbShown(M.U(s, 'forget')); return k ? `selepas ${M.EBB_T[k - 1]}: ${M.EBB[k - 1][1]}% penjimatan
Ebbinghaus, 1885` : "penjimatan semasa belajar semula\nEbbinghaus, 1885"; }
      case 'interfere': { const g = M.INTERFERE[M.part(s, 'interfere', 2).k]; return `${g.name}\n${g.text}`; }
      case 'loftus': return `nampak kaca pecah (sebenarnya tiada)
${M.GLASS.map(g => `${g.verb}: ${g.yes}/${g.n}`).join(' · ')}`;
      case 'g': return "setiap skor = g + s\nsatu ilustrasi";
      case 'normal': { const b = M.BANDS[M.part(s, 'normal', 3).k]; return `${M.IQ.mean - b.k * M.IQ.sd}–${M.IQ.mean + b.k * M.IQ.sd}: ${b.pct}% skor
min ${M.IQ.mean}, SP ${M.IQ.sd}`; }
      case 'target': return "rapat antara satu sama lain: boleh dipercayai\ntepat pada sasaran: sah";
    }
    return '';
  },
});
