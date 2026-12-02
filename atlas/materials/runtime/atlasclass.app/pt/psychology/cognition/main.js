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
      case 'stores': return `${M.STORE.n} estímulos → ${M.STORE_ATT} atendidos → ${M.STORE_LTM} codificados
uma ilustração do modelo de múltiplos armazenamentos`;
      case 'gestalt': { const g = M.GESTALT[M.part(s, 'gestalt', 4).k]; return `${g.name}
${M.GRID * M.GRID} discos idênticos`; }
      case 'attend': return `passes contados: ${M.passCount(M.U(s, 'attend'))}
gorila notado por cerca de metade`;
      case 'depth': { const d = M.depthD(M.U(s, 'depth')); return `distância ${d.toFixed(1)} unidades
convergência ${M.convergence(d).toFixed(0)}°`; }
      case 'proto': { const p = M.PROBES[M.part(s, 'proto', 3).k]; return `${p.name} é uma ave?
${p.yes ? 'yes, ' : ''}${p.speed}`; }
      case 'search': { const p = M.part(s, 'search', 2); return `${p.k ? 'heuristic' : 'algorithm'}: ${M.searchOpen(p.k, p.u)} verificações
de ${M.SEARCH.n} possibilidades`; }
      case 'coins': { const n = M.flipsLanded(M.U(s, 'coins')); return `${n ? `run: ${M.runOf(n)} ${M.FLIPS[n - 1] === 'H' ? 'heads' : 'tails'}` : 'flipping'}
próximo lançamento: ${pc(M.P_HEADS)} cara`; }
      case 'wm': return `executivo central → ${M.WM[M.part(s, 'wm', 2).k].name.toLowerCase()}
${M.WM[M.part(s, 'wm', 2).k].text}`;
      case 'chunk': return M.chunkW(M.U(s, 'chunk')) < 0.5 ? `${M.LETTERS.length} letras
amplitude ${M.MILLER.span} ± ${M.MILLER.pm}` : `${M.CHUNKS.length} blocos
amplitude ${M.MILLER.span} ± ${M.MILLER.pm}`;
      case 'serial': return M.serialU(M.U(s, 'serial')).late > 0.5 ? "após um intervalo: sem recência\ndados hipotéticos" : "lembrado de imediato: primazia e recência\ndados hipotéticos";
      case 'decay': { const t = M.decayT(M.U(s, 'decay')); return `intervalo de ${t.toFixed(1)} s, repetição bloqueada
lembrado ${Math.round(M.recallAt(t))}% (ilustrativo)`; }
      case 'context': return `mesmo local: ${M.CTX.filter(c => c.learn === c.test).map(c => c.words).join(', ')} palavras
local diferente: ${M.CTX.filter(c => c.learn !== c.test).map(c => c.words).join(', ')} (hipotético)`;
      case 'forget': { const k = M.ebbShown(M.U(s, 'forget')); return k ? `após ${M.EBB_T[k - 1]}: ${M.EBB[k - 1][1]}% de economia
Ebbinghaus, 1885` : "economia no reaprendizado\nEbbinghaus, 1885"; }
      case 'interfere': { const g = M.INTERFERE[M.part(s, 'interfere', 2).k]; return `${g.name}\n${g.text}`; }
      case 'loftus': return `viu vidro quebrado (não havia)
${M.GLASS.map(g => `${g.verb}: ${g.yes}/${g.n}`).join(' · ')}`;
      case 'g': return "cada resultado = g + s\numa ilustração";
      case 'normal': { const b = M.BANDS[M.part(s, 'normal', 3).k]; return `${M.IQ.mean - b.k * M.IQ.sd}–${M.IQ.mean + b.k * M.IQ.sd}: ${b.pct}% dos resultados
média ${M.IQ.mean}, DP ${M.IQ.sd}`; }
      case 'target': return "próximos entre si: confiável\nno centro do alvo: válido";
    }
    return '';
  },
});
