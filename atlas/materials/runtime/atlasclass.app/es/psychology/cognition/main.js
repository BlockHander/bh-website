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
una ilustración del modelo multialmacén`;
      case 'gestalt': { const g = M.GESTALT[M.part(s, 'gestalt', 4).k]; return `${g.name}
${M.GRID * M.GRID} discos idénticos`; }
      case 'attend': return `pases contados: ${M.passCount(M.U(s, 'attend'))}
el gorila lo nota cerca de la mitad`;
      case 'depth': { const d = M.depthD(M.U(s, 'depth')); return `distancia ${d.toFixed(1)} unidades
convergencia ${M.convergence(d).toFixed(0)}°`; }
      case 'proto': { const p = M.PROBES[M.part(s, 'proto', 3).k]; return `¿un ${p.name} es un ave?
${p.yes ? 'yes, ' : ''}${p.speed}`; }
      case 'search': { const p = M.part(s, 'search', 2); return `${p.k ? 'heuristic' : 'algorithm'}: ${M.searchOpen(p.k, p.u)} revisiones
de ${M.SEARCH.n} posibilidades`; }
      case 'coins': { const n = M.flipsLanded(M.U(s, 'coins')); return `${n ? `run: ${M.runOf(n)} ${M.FLIPS[n - 1] === 'H' ? 'heads' : 'tails'}` : 'flipping'}
siguiente lanzamiento: ${pc(M.P_HEADS)} águila`; }
      case 'wm': return `ejecutivo central → ${M.WM[M.part(s, 'wm', 2).k].name.toLowerCase()}
${M.WM[M.part(s, 'wm', 2).k].text}`;
      case 'chunk': return M.chunkW(M.U(s, 'chunk')) < 0.5 ? `${M.LETTERS.length} letras
amplitud ${M.MILLER.span} ± ${M.MILLER.pm}` : `${M.CHUNKS.length} bloques
amplitud ${M.MILLER.span} ± ${M.MILLER.pm}`;
      case 'serial': return M.serialU(M.U(s, 'serial')).late > 0.5 ? "tras una demora: sin efecto de recencia\ndatos hipotéticos" : "recuerdo inmediato: primacía y recencia\ndatos hipotéticos";
      case 'decay': { const t = M.decayT(M.U(s, 'decay')); return `demora de ${t.toFixed(1)} s, repaso bloqueado
recordado ${Math.round(M.recallAt(t))}% (ilustrativo)`; }
      case 'context': return `mismo lugar: ${M.CTX.filter(c => c.learn === c.test).map(c => c.words).join(', ')} palabras
lugar distinto: ${M.CTX.filter(c => c.learn !== c.test).map(c => c.words).join(', ')} (hipotético)`;
      case 'forget': { const k = M.ebbShown(M.U(s, 'forget')); return k ? `tras ${M.EBB_T[k - 1]}: ${M.EBB[k - 1][1]}% de ahorro
Ebbinghaus, 1885` : "ahorro al reaprender\nEbbinghaus, 1885"; }
      case 'interfere': { const g = M.INTERFERE[M.part(s, 'interfere', 2).k]; return `${g.name}\n${g.text}`; }
      case 'loftus': return `vio vidrios rotos (no había)
${M.GLASS.map(g => `${g.verb}: ${g.yes}/${g.n}`).join(' · ')}`;
      case 'g': return "cada puntuación = g + s\nuna ilustración";
      case 'normal': { const b = M.BANDS[M.part(s, 'normal', 3).k]; return `${M.IQ.mean - b.k * M.IQ.sd}–${M.IQ.mean + b.k * M.IQ.sd}: ${b.pct}% de las puntuaciones
media ${M.IQ.mean}, DE ${M.IQ.sd}`; }
      case 'target': return "cerca unos de otros: confiable\nen el centro del blanco: válido";
    }
    return '';
  },
});
