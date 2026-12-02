// Chapter 1: the elements of 2-D design, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'intro': return `${M.introStage(M.U(s, 'intro'))}
ponto → linha → forma → valor`;
      case 'vocab': { const e = M.ELEMENTS[M.cycle(s, 'vocab', M.ELEMENTS.length).k]; return `${e.name}: ${e.is}
${M.ELEMENTS.length} elementos · ${M.PRINCIPLES.length} princípios`; }
      case 'point': { const u = M.U(s, 'point'); return `fileira: ${M.rowShown(u)} de ${M.ROW_N} pontos · pontilhado: ${M.stipShown(u)} de ${M.STIP.n} pontos
mais pontos numa área: um tom mais escuro`; }
      case 'lines': { const l = M.LINES[M.cycle(s, 'lines', M.LINES.length).k]; return `${l.name}\n${l.is}`; }
      case 'weight': { const u = M.U(s, 'weight'), x = M.penAt(u), a = M.angleAt(u); return `pressão ${pc(M.pressure(x))}: meia-largura ${M.weightAt(x).toFixed(2)}
linha a ${Math.round(a)}°: ${M.dirOf(a)}`; }
      case 'shape': { const m = M.organicAt(M.U(s, 'shape')); return `${pc(m)} do caminho do geométrico ao orgânico
só a borda muda`; }
      case 'posneg': return M.liftAt(M.U(s, 'posneg')) > 0.5 ? "forma positiva destacada\nsobra a forma negativa: também é uma forma" : "formas positiva e negativa\ncompartilham todas as bordas";
      case 'layers': return M.spreadAt(M.U(s, 'layers')) > 0.5 ? `${M.LAYERS.length} planos, afastados
a frente cobre o meio, que cobre o fundo` : `${M.LAYERS.length} planos, achatados
um só plano pictórico`;
      case 'form': { const t = M.lightAt(M.U(s, 'form')); return `luz vinda de ${t > 95 ? "cima, à esquerda" : t < 85 ? "cima, à direita" : 'above'}
valores: passos ${M.SPHERE.highlight} a ${M.SPHERE['cast shadow']}`; }
      case 'value': { const g = Math.round(M.groundAt(M.U(s, 'value'))), c = Math.abs(g - M.CONTRAST.fig); return `figura no passo ${M.CONTRAST.fig} · fundo no passo ${g}
diferença: ${c} na escala`; }
      case 'key': { const k = M.cycle(s, 'key', M.KEYS.length).k, [a, b] = M.rangeOf(k); return `${M.KEYS[k].name}
passos ${a}–${b} de ${M.STEPS}`; }
      case 'texture': { const t = M.tipAt(M.U(s, 'texture')), k = Math.min(Math.floor(t * 3), 2); return `${M.TEXTURE[k].name}\n${M.TEXTURE[k].felt ? "sentida: a superfície realmente se eleva" : "vista, não sentida: a superfície é plana"}`; }
      case 'space': return M.deepAt(M.U(s, 'space')) > 0.5 ? `espaço profundo
indícios: ${M.CUES.join(', ')}` : "espaço raso\nsem indícios de profundidade: as formas ficam sobre a superfície";
      case 'trans': return `plano da frente ${pc(M.opAt(M.U(s, 'trans')))} opaco
película: 1 folha ${pc(M.cover(1))}, 2 ${pc(M.cover(2))}, 3 ${pc(M.cover(3))}`;
      case 'time': return `quadro ${M.cycle(s, 'time', M.FRAMES).k + 1} de ${M.FRAMES}
movimento implícito: ${M.GHOSTS} repetições esmaecendo`;
    }
    return '';
  },
});
