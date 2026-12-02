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
      case 'round': return `penonton pada ${Math.round(M.viewAz(M.U(s, 'round')))}° mengelilingi form
relief: dilihat dari hadapan sahaja`;
      case 'line': { const l = M.lineU(M.U(s, 'line')); return `garisan sebenar: ${pc(l.head - l.tail)} dawai dilukis
garisan tersirat: ${M.LINE.beads} manik yang disambung oleh mata`; }
      case 'plane': { const u = M.U(s, 'plane'); return `lipatan: ${Math.round(M.foldDeg(u))}° sepanjang lipatan
lurah: ${pc(M.slotU(u))} bertaut`; }
      case 'form': return `isi padu terkurung: ${Math.round(M.FORM_VOL * M.formFill(M.U(s, 'form'))).toLocaleString('en-US')} daripada ${M.FORM_VOL.toLocaleString('en-US')} cm³`;
      case 'mass': { const z = M.cutZ(M.clk(s, 'mass')); return `potongan ${Math.round(z)} cm ke dalam: pejal 100%, bingkai ${pc(M.frameSection(z))} bahan
bingkai keseluruhan: ${M.FRAME_VOL} cm³, ${pc(M.FRAME_SHARE)} daripada yang pejal`; }
      case 'space': { const w = M.voidW(M.U(s, 'space')); return `lompang ${w.toFixed(1)} cm persegi dalam blok ${M.SPACE.side} cm
ditempati ${pc(1 - M.voidShare(w))} · tidak ditempati ${pc(M.voidShare(w))} daripada bahagian hadapan`; }
      case 'layer': { const k = M.layersDown(M.U(s, 'layer')); return `${k} daripada ${M.LAYER.n} lapisan · tinggi ${k * M.LAYER.th} mm`; }
      case 'texture': { const x = M.stylusX(M.clk(s, 'texture')); return `stilus ${Math.round(x)} mm sepanjang: tinggi ${M.texH(x).toFixed(1)} mm
${x < M.TEX_W ? "tekstur sebenar: kesat" : "tekstur tersirat: hanya dilihat"}`; }
      case 'value': { const a = Math.round(M.faceAz(M.clk(s, 'value'))); return `permukaan A ${M.faceOff(a)}° daripada cahaya: nilai ${pc(M.faceValue(a))}
warna tempatan tidak berubah`; }
      case 'opacity': { const o = M.wallOpacity(M.clk(s, 'opacity')); return `dinding ${pc(o)} legap
${M.opaWord(o)}`; }
      case 'time': return `bilah: satu pusingan setiap ${M.TIME.vane} s
ais: ${pc(M.iceLeft(M.U(s, 'time')))} tinggal`;
      case 'sampler': { const k = M.sampleAt(s); return `${k + 1} daripada ${M.ELEMENTS.length}: ${M.ELEMENTS[k]}`; }
    }
    return '';
  },
});
