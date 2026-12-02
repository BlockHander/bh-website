// Chapter 4: proof of work, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const n0 = v => v.toLocaleString('en-US');

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 13,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pow': { const p = M.powAt(t(s, 'pow')); return `nonce ${M.TRIES[p.k].nonce}\n${p.k === M.SHOW - 1 ? "abaixo do alvo" : "alto demais"}`; }
      case 'tries': return `média de ${n0(Math.round(M.MEAN_TRIES))} tentativas
esperado ${n0(M.EXPECT)}`;
      case 'expo': { const x = M.expoAt(t(s, 'expo')).x; return `P(espera > ${x.toFixed(0)} min)
= ${(100 * M.pLonger(x)).toFixed(1)}%`; }
      case 'retarget': { const i = Math.min(M.POWER.length - 1, Math.floor(M.retargetAt(t(s, 'retarget')).x)); return `janela ${i + 1}: poder ×${M.POWER[i]}
${M.WINDOWS[i].interval.toFixed(1)} min por bloco`; }
      case 'fork': { const f = M.forkAt(t(s, 'fork')); return f.settle > 0.5 ? "A vence; B fica obsoleto" : f.split > 0.5 ? "dois blocos na mesma altura" : "uma cadeia"; }
      case 'race': { const z = Math.round(M.raceAt(t(s, 'race')).z); return `z = ${z}
q = 0.1: ${M.catchUp(0.1, z).toFixed(5)}`; }
      case 'supply': { const e = Math.min(7, Math.floor(M.supplyAt(t(s, 'supply')).era)); return `era ${e + 1}: ${M.ERAS[e].sub / M.SAT} por bloco
limite ${M.supplyStr}`; }
    }
    return '';
  },
});
