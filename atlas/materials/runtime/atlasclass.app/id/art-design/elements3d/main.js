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
      case 'round': return `penonton di ${Math.round(M.viewAz(M.U(s, 'round')))}° mengelilingi bentuk
relief: hanya dilihat dari depan`;
      case 'line': { const l = M.lineU(M.U(s, 'line')); return `garis nyata: ${pc(l.head - l.tail)} kawat tergambar
garis semu: ${M.LINE.beads} manik yang dihubungkan mata`; }
      case 'plane': { const u = M.U(s, 'plane'); return `lipatan: ${Math.round(M.foldDeg(u))}° pada lekukan
ceruk: ${pc(M.slotU(u))} terpasang`; }
      case 'form': return `volume yang terkurung: ${Math.round(M.FORM_VOL * M.formFill(M.U(s, 'form'))).toLocaleString('en-US')} dari ${M.FORM_VOL.toLocaleString('en-US')} cm³`;
      case 'mass': { const z = M.cutZ(M.clk(s, 'mass')); return `dipotong ${Math.round(z)} cm ke dalam: padat 100%, rangka ${pc(M.frameSection(z))} bahan
rangka seluruhnya: ${M.FRAME_VOL} cm³, ${pc(M.FRAME_SHARE)} dari bentuk padat`; }
      case 'space': { const w = M.voidW(M.U(s, 'space')); return `rongga ${w.toFixed(1)} cm persegi pada balok ${M.SPACE.side} cm
terisi ${pc(1 - M.voidShare(w))} · kosong ${pc(M.voidShare(w))} dari bidang depan`; }
      case 'layer': { const k = M.layersDown(M.U(s, 'layer')); return `${k} dari ${M.LAYER.n} lapisan · tinggi ${k * M.LAYER.th} mm`; }
      case 'texture': { const x = M.stylusX(M.clk(s, 'texture')); return `stilus ${Math.round(x)} mm ke samping: tinggi ${M.texH(x).toFixed(1)} mm
${x < M.TEX_W ? "tekstur nyata: terasa di jari" : "tekstur semu: hanya terlihat"}`; }
      case 'value': { const a = Math.round(M.faceAz(M.clk(s, 'value'))); return `sisi A ${M.faceOff(a)}° dari cahaya: gelap-terang ${pc(M.faceValue(a))}
warna lokal tidak berubah`; }
      case 'opacity': { const o = M.wallOpacity(M.clk(s, 'opacity')); return `dinding ${pc(o)} buram
${M.opaWord(o)}`; }
      case 'time': return `baling-baling: satu putaran tiap ${M.TIME.vane} s
es: tersisa ${pc(M.iceLeft(M.U(s, 'time')))}`;
      case 'sampler': { const k = M.sampleAt(s); return `${k + 1} dari ${M.ELEMENTS.length}: ${M.ELEMENTS[k]}`; }
    }
    return '';
  },
});
