// Chapter 1: the elements of 3-D design, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { pc } = M;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'round': return `espectador a ${Math.round(M.viewAz(M.U(s, 'round')))}° alrededor de la forma
el relieve: se ve solo de frente`;
      case 'line': { const l = M.lineU(M.U(s, 'line')); return `línea real: ${pc(l.head - l.tail)} del alambre dibujado
línea implícita: ${M.LINE.beads} cuentas que el ojo une`; }
      case 'plane': { const u = M.U(s, 'plane'); return `pliegue: ${Math.round(M.foldDeg(u))}° sobre la marca
ranuras: ${pc(M.slotU(u))} encajadas`; }
      case 'form': return `volumen encerrado: ${Math.round(M.FORM_VOL * M.formFill(M.U(s, 'form'))).toLocaleString('en-US')} de ${M.FORM_VOL.toLocaleString('en-US')} cm³`;
      case 'mass': { const z = M.cutZ(M.clk(s, 'mass')); return `corte a ${Math.round(z)} cm: sólido 100%, marco ${pc(M.frameSection(z))} del material
marco en total: ${M.FRAME_VOL} cm³, ${pc(M.FRAME_SHARE)} del sólido`; }
      case 'space': { const w = M.voidW(M.U(s, 'space')); return `vacío de ${w.toFixed(1)} cm de lado en un bloque de ${M.SPACE.side} cm
ocupado ${pc(1 - M.voidShare(w))} · desocupado ${pc(M.voidShare(w))} del frente`; }
      case 'layer': { const k = M.layersDown(M.U(s, 'layer')); return `${k} de ${M.LAYER.n} capas · ${k * M.LAYER.th} mm de altura`; }
      case 'texture': { const x = M.stylusX(M.clk(s, 'texture')); return `estilete a ${Math.round(x)} mm: ${M.texH(x).toFixed(1)} mm de alto
${x < M.TEX_W ? "textura real: fieltro" : "textura implícita: solo vista"}`; }
      case 'value': { const a = Math.round(M.faceAz(M.clk(s, 'value'))); return `cara A a ${M.faceOff(a)}° de la luz: valor ${pc(M.faceValue(a))}
el color local no cambia`; }
      case 'opacity': { const o = M.wallOpacity(M.clk(s, 'opacity')); return `paredes ${pc(o)} opacas
${M.opaWord(o)}`; }
      case 'time': return `aspa: una vuelta cada ${M.TIME.vane} s
hielo: queda ${pc(M.iceLeft(M.U(s, 'time')))}`;
      case 'sampler': { const k = M.sampleAt(s); return `${k + 1} de ${M.ELEMENTS.length}: ${M.ELEMENTS[k]}`; }
    }
    return '';
  },
});
