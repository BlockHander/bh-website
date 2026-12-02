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
punto → línea → forma → valor`;
      case 'vocab': { const e = M.ELEMENTS[M.cycle(s, 'vocab', M.ELEMENTS.length).k]; return `${e.name}: ${e.is}
${M.ELEMENTS.length} elementos · ${M.PRINCIPLES.length} principios`; }
      case 'point': { const u = M.U(s, 'point'); return `fila: ${M.rowShown(u)} de ${M.ROW_N} puntos · punteado: ${M.stipShown(u)} de ${M.STIP.n} puntos
más puntos en un área: un tono más oscuro`; }
      case 'lines': { const l = M.LINES[M.cycle(s, 'lines', M.LINES.length).k]; return `${l.name}\n${l.is}`; }
      case 'weight': { const u = M.U(s, 'weight'), x = M.penAt(u), a = M.angleAt(u); return `presión ${pc(M.pressure(x))}: medio ancho ${M.weightAt(x).toFixed(2)}
línea a ${Math.round(a)}°: ${M.dirOf(a)}`; }
      case 'shape': { const m = M.organicAt(M.U(s, 'shape')); return `${pc(m)} del camino de lo geométrico a lo orgánico
solo cambia el borde`; }
      case 'posneg': return M.liftAt(M.U(s, 'posneg')) > 0.5 ? "forma positiva levantada\nqueda la forma negativa: también es una forma" : "formas positiva y negativa\ncomparten cada borde";
      case 'layers': return M.spreadAt(M.U(s, 'layers')) > 0.5 ? `${M.LAYERS.length} planos, separados
el frontal cubre al medio y este cubre al trasero` : `${M.LAYERS.length} planos, aplastados
un solo plano pictórico`;
      case 'form': { const t = M.lightAt(M.U(s, 'form')); return `luz desde ${t > 95 ? "arriba a la izquierda" : t < 85 ? "arriba a la derecha" : 'above'}
valores: pasos ${M.SPHERE.highlight} a ${M.SPHERE['cast shadow']}`; }
      case 'value': { const g = Math.round(M.groundAt(M.U(s, 'value'))), c = Math.abs(g - M.CONTRAST.fig); return `figura paso ${M.CONTRAST.fig} · fondo paso ${g}
diferencia: ${c} en la escala`; }
      case 'key': { const k = M.cycle(s, 'key', M.KEYS.length).k, [a, b] = M.rangeOf(k); return `${M.KEYS[k].name}
pasos ${a}–${b} de ${M.STEPS}`; }
      case 'texture': { const t = M.tipAt(M.U(s, 'texture')), k = Math.min(Math.floor(t * 3), 2); return `${M.TEXTURE[k].name}\n${M.TEXTURE[k].felt ? "sentida: la superficie realmente se eleva" : "vista, no sentida: la superficie es plana"}`; }
      case 'space': return M.deepAt(M.U(s, 'space')) > 0.5 ? `espacio profundo
señales: ${M.CUES.join(', ')}` : "espacio poco profundo\nsin señales de profundidad: las formas están sobre la superficie";
      case 'trans': return `plano frontal ${pc(M.opAt(M.U(s, 'trans')))} opaco
película: 1 hoja ${pc(M.cover(1))}, 2 ${pc(M.cover(2))}, 3 ${pc(M.cover(3))}`;
      case 'time': return `cuadro ${M.cycle(s, 'time', M.FRAMES).k + 1} de ${M.FRAMES}
movimiento implícito: ${M.GHOSTS} repeticiones que se desvanecen`;
    }
    return '';
  },
});
