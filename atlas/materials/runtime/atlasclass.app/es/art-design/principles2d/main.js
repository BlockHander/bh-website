// Chapter 2: principles of 2-D design, on the shared book.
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
      case 'open': return M.openW(M.U(s, 'open')) > 0.5 ? "ordenadas: un punto focal, un ritmo, una jerarquía\nlas mismas seis formas" : "dispersas: sin punto focal, sin agrupación\nlas mismas seis formas";
      case 'unity': { const k = M.uniK(M.U(s, 'unity')); return `${k} de ${M.UNI_N} mosaicos con variación
${M.uniZone(k)} (ilustrativo)`; }
      case 'sym': return `simétrico: reflejado a través del eje
radial: ${M.RADIAL.n} repeticiones, a ${M.RAD_STEP}° una de otra`;
      case 'beam': { const d = M.balD(M.U(s, 'beam')); return `izquierda ${M.BAL_BIG} × ${M.BAL.bd} = ${M.BAL_ML} · derecha ${M.BAL_SMALL} × ${d.toFixed(1)} = ${M.balMR(d).toFixed(1)}
${M.balSay(d)} (peso contado por área)`; }
      case 'emph': { const m = M.METHODS[M.cycle(s, 'emph', M.METHODS.length).k]; return `énfasis por ${m.name}
${m.how}`; }
      case 'contrast': { const a = M.cycle(s, 'contrast', M.CONTRASTS.length), c = M.CONTRASTS[a.k], k = M.contrastK(a.u); return `contraste de ${c.name}: ${k < 0.5 ? 'low' : 'high'}
${k < 0.5 ? c.low : c.high}`; }
      case 'pattern': return M.patSay(M.U(s, 'pattern'));
      case 'rhythm': return M.RHYTHMS.map(r => `${r.name}: ${r.how}`).join('\n');
      case 'move': return `el ojo ${M.STOPS[M.moveLeg(M.U(s, 'move')) + 1].say}`;
      case 'scale': return `${M.headsAt(M.U(s, 'scale')).toFixed(1)} cabezas de alto
${M.FORMATS.map(f => `${f.name} ${f.h} × ${f.w} in`).join(' · ')} · espectador a ${M.VIEWER} in`;
      case 'fg': return `reversible: la mitad ${M.fgSide(M.U(s, 'fg'))} se lee como figura
estable · reversible · ambiguo`;
      case 'juxt': return `${pc(M.juxW(M.U(s, 'juxt')))} dispersas
conexión: una línea roja que cruza ambas obras`;
      case 'hier': { const u = M.U(s, 'hier'), l = M.hierLevel(u); return M.hierW(u) < 0.5 ? "nueve bloques iguales: sin jerarquía" : l < 0 ? `${M.LEVELS.length} levels` : `nivel ${l + 1}, ${M.LEVELS[l].name}: ${M.LEVELS[l].by}`; }
      case 'group': { const p = M.grpPhase(M.U(s, 'group')); return `${p}\n${M.GRP_SAY[p]}`; }
      case 'closure': return `los guiones cubren ${pc(M.cloCover(M.U(s, 'closure')))} del círculo
el ojo cierra los huecos y sigue la línea`;
      case 'rowd': { const p = M.PORTS[M.cycle(s, 'rowd', M.PORTS.length).k]; return `portafolio ${p.key} (hipotético): puntuación de la fila D ${M.rowD(p.levels)}
${[4, 3, 2, 1].map(l => `${M.count(p.levels, l)} ${M.SKILL[l]}`).join(' · ')}`; }
    }
    return '';
  },
});
