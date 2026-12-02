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
      case 'round': return `viewer at ${Math.round(M.viewAz(M.U(s, 'round')))}° round the form\nthe relief: seen from the front only`;
      case 'line': { const l = M.lineU(M.U(s, 'line')); return `actual line: ${pc(l.head - l.tail)} of the wire drawn\nimplied line: ${M.LINE.beads} beads the eye joins`; }
      case 'plane': { const u = M.U(s, 'plane'); return `fold: ${Math.round(M.foldDeg(u))}° along the crease\nslots: ${pc(M.slotU(u))} engaged`; }
      case 'form': return `volume enclosed: ${Math.round(M.FORM_VOL * M.formFill(M.U(s, 'form'))).toLocaleString('en-US')} of ${M.FORM_VOL.toLocaleString('en-US')} cm³`;
      case 'mass': { const z = M.cutZ(M.clk(s, 'mass')); return `cut ${Math.round(z)} cm in: solid 100%, frame ${pc(M.frameSection(z))} material\nframe in all: ${M.FRAME_VOL} cm³, ${pc(M.FRAME_SHARE)} of the solid`; }
      case 'space': { const w = M.voidW(M.U(s, 'space')); return `void ${w.toFixed(1)} cm square in a ${M.SPACE.side} cm block\noccupied ${pc(1 - M.voidShare(w))} · unoccupied ${pc(M.voidShare(w))} of the front`; }
      case 'layer': { const k = M.layersDown(M.U(s, 'layer')); return `${k} of ${M.LAYER.n} layers · ${k * M.LAYER.th} mm tall`; }
      case 'texture': { const x = M.stylusX(M.clk(s, 'texture')); return `stylus ${Math.round(x)} mm along: ${M.texH(x).toFixed(1)} mm high\n${x < M.TEX_W ? 'actual texture: felt' : 'implied texture: only seen'}`; }
      case 'value': { const a = Math.round(M.faceAz(M.clk(s, 'value'))); return `face A ${M.faceOff(a)}° from the light: value ${pc(M.faceValue(a))}\nlocal color unchanged`; }
      case 'opacity': { const o = M.wallOpacity(M.clk(s, 'opacity')); return `walls ${pc(o)} opaque\n${M.opaWord(o)}`; }
      case 'time': return `vane: one turn every ${M.TIME.vane} s\nice: ${pc(M.iceLeft(M.U(s, 'time')))} left`;
      case 'sampler': { const k = M.sampleAt(s); return `${k + 1} of ${M.ELEMENTS.length}: ${M.ELEMENTS[k]}`; }
    }
    return '';
  },
});
