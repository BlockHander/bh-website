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
      case 'round': return `observador a ${Math.round(M.viewAz(M.U(s, 'round')))}° em volta da forma
o relevo: visto só de frente`;
      case 'line': { const l = M.lineU(M.U(s, 'line')); return `linha real: ${pc(l.head - l.tail)} do arame desenhado
linha implícita: ${M.LINE.beads} contas que o olho une`; }
      case 'plane': { const u = M.U(s, 'plane'); return `dobra: ${Math.round(M.foldDeg(u))}° ao longo do vinco
encaixes: ${pc(M.slotU(u))} encaixados`; }
      case 'form': return `volume contido: ${Math.round(M.FORM_VOL * M.formFill(M.U(s, 'form'))).toLocaleString('en-US')} de ${M.FORM_VOL.toLocaleString('en-US')} cm³`;
      case 'mass': { const z = M.cutZ(M.clk(s, 'mass')); return `corte a ${Math.round(z)} cm: maciço 100%, moldura ${pc(M.frameSection(z))} de material
moldura inteira: ${M.FRAME_VOL} cm³, ${pc(M.FRAME_SHARE)} do maciço`; }
      case 'space': { const w = M.voidW(M.U(s, 'space')); return `vazio de ${w.toFixed(1)} cm de lado num bloco de ${M.SPACE.side} cm
ocupado ${pc(1 - M.voidShare(w))} · desocupado ${pc(M.voidShare(w))} da frente`; }
      case 'layer': { const k = M.layersDown(M.U(s, 'layer')); return `${k} de ${M.LAYER.n} camadas · ${k * M.LAYER.th} mm de altura`; }
      case 'texture': { const x = M.stylusX(M.clk(s, 'texture')); return `estilete a ${Math.round(x)} mm: ${M.texH(x).toFixed(1)} mm de altura
${x < M.TEX_W ? "textura real: tátil" : "textura implícita: só vista"}`; }
      case 'value': { const a = Math.round(M.faceAz(M.clk(s, 'value'))); return `face A a ${M.faceOff(a)}° da luz: valor ${pc(M.faceValue(a))}
cor local inalterada`; }
      case 'opacity': { const o = M.wallOpacity(M.clk(s, 'opacity')); return `paredes ${pc(o)} opacas
${M.opaWord(o)}`; }
      case 'time': return `hélice: uma volta a cada ${M.TIME.vane} s
gelo: ${pc(M.iceLeft(M.U(s, 'time')))} restante`;
      case 'sampler': { const k = M.sampleAt(s); return `${k + 1} de ${M.ELEMENTS.length}: ${M.ELEMENTS[k]}`; }
    }
    return '';
  },
});
