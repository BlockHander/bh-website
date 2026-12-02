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
      case 'open': return M.openW(M.U(s, 'open')) > 0.5 ? "organizadas: um ponto focal, um ritmo, uma hierarquia\nas mesmas seis formas" : "espalhadas: sem ponto focal, sem agrupamento\nas mesmas seis formas";
      case 'unity': { const k = M.uniK(M.U(s, 'unity')); return `${k} de ${M.UNI_N} peças variadas
${M.uniZone(k)} (ilustrativo)`; }
      case 'sym': return `simétrico: espelhado em torno do eixo
radial: ${M.RADIAL.n} repetições, a ${M.RAD_STEP}° uma da outra`;
      case 'beam': { const d = M.balD(M.U(s, 'beam')); return `esquerda ${M.BAL_BIG} × ${M.BAL.bd} = ${M.BAL_ML} · direita ${M.BAL_SMALL} × ${d.toFixed(1)} = ${M.balMR(d).toFixed(1)}
${M.balSay(d)} (peso contado pela área)`; }
      case 'emph': { const m = M.METHODS[M.cycle(s, 'emph', M.METHODS.length).k]; return `ênfase por ${m.name}
${m.how}`; }
      case 'contrast': { const a = M.cycle(s, 'contrast', M.CONTRASTS.length), c = M.CONTRASTS[a.k], k = M.contrastK(a.u); return `contraste de ${c.name}: ${k < 0.5 ? 'low' : 'high'}
${k < 0.5 ? c.low : c.high}`; }
      case 'pattern': return M.patSay(M.U(s, 'pattern'));
      case 'rhythm': return M.RHYTHMS.map(r => `${r.name}: ${r.how}`).join('\n');
      case 'move': return `o olhar ${M.STOPS[M.moveLeg(M.U(s, 'move')) + 1].say}`;
      case 'scale': return `${M.headsAt(M.U(s, 'scale')).toFixed(1)} cabeças de altura
${M.FORMATS.map(f => `${f.name} ${f.h} × ${f.w} in`).join(' · ')} · observador a ${M.VIEWER} in`;
      case 'fg': return `reversível: a metade ${M.fgSide(M.U(s, 'fg'))} é lida como figura
estável · reversível · ambíguo`;
      case 'juxt': return `${pc(M.juxW(M.U(s, 'juxt')))} espalhados
conexão: uma linha vermelha atravessa as duas obras`;
      case 'hier': { const u = M.U(s, 'hier'), l = M.hierLevel(u); return M.hierW(u) < 0.5 ? "nove blocos iguais: sem hierarquia" : l < 0 ? `${M.LEVELS.length} levels` : `nível ${l + 1}, ${M.LEVELS[l].name}: ${M.LEVELS[l].by}`; }
      case 'group': { const p = M.grpPhase(M.U(s, 'group')); return `${p}\n${M.GRP_SAY[p]}`; }
      case 'closure': return `os traços cobrem ${pc(M.cloCover(M.U(s, 'closure')))} do círculo
o olhar fecha as lacunas e segue a linha`;
      case 'rowd': { const p = M.PORTS[M.cycle(s, 'rowd', M.PORTS.length).k]; return `portfólio ${p.key} (hipotético): nota da linha D ${M.rowD(p.levels)}
${[4, 3, 2, 1].map(l => `${M.count(p.levels, l)} ${M.SKILL[l]}`).join(' · ')}`; }
    }
    return '';
  },
});
