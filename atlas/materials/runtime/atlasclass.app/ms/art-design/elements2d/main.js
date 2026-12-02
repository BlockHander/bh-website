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
titik → garisan → rupa → nilai`;
      case 'vocab': { const e = M.ELEMENTS[M.cycle(s, 'vocab', M.ELEMENTS.length).k]; return `${e.name}: ${e.is}
${M.ELEMENTS.length} unsur · ${M.PRINCIPLES.length} prinsip`; }
      case 'point': { const u = M.U(s, 'point'); return `baris: ${M.rowShown(u)} daripada ${M.ROW_N} titik · stipple: ${M.stipShown(u)} daripada ${M.STIP.n} titik
lebih banyak titik dalam satu kawasan: ton lebih gelap`; }
      case 'lines': { const l = M.LINES[M.cycle(s, 'lines', M.LINES.length).k]; return `${l.name}\n${l.is}`; }
      case 'weight': { const u = M.U(s, 'weight'), x = M.penAt(u), a = M.angleAt(u); return `tekanan ${pc(M.pressure(x))}: separuh lebar ${M.weightAt(x).toFixed(2)}
garisan pada ${Math.round(a)}°: ${M.dirOf(a)}`; }
      case 'shape': { const m = M.organicAt(M.U(s, 'shape')); return `${pc(m)} dari geometri ke organik
hanya tepi yang berubah`; }
      case 'posneg': return M.liftAt(M.U(s, 'posneg')) > 0.5 ? "rupa positif diangkat keluar\nrupa negatif tinggal: juga satu rupa" : "rupa positif dan negatif\nberkongsi setiap tepi";
      case 'layers': return M.spreadAt(M.U(s, 'layers')) > 0.5 ? `${M.LAYERS.length} satah, ditarik berasingan
hadapan menutup tengah menutup belakang` : `${M.LAYERS.length} satah, ditekan rata
satu satah gambar`;
      case 'form': { const t = M.lightAt(M.U(s, 'form')); return `cahaya dari ${t > 95 ? "kiri atas" : t < 85 ? "kanan atas" : 'above'}
nilai: langkah ${M.SPHERE.highlight} hingga ${M.SPHERE['cast shadow']}`; }
      case 'value': { const g = Math.round(M.groundAt(M.U(s, 'value'))), c = Math.abs(g - M.CONTRAST.fig); return `langkah figura ${M.CONTRAST.fig} · langkah latar ${g}
beza: ${c} pada skala`; }
      case 'key': { const k = M.cycle(s, 'key', M.KEYS.length).k, [a, b] = M.rangeOf(k); return `${M.KEYS[k].name}
langkah ${a}–${b} daripada ${M.STEPS}`; }
      case 'texture': { const t = M.tipAt(M.U(s, 'texture')), k = Math.min(Math.floor(t * 3), 2); return `${M.TEXTURE[k].name}\n${M.TEXTURE[k].felt ? "dirasa: permukaan benar-benar timbul" : "dilihat, tidak dirasa: permukaan rata"}`; }
      case 'space': return M.deepAt(M.U(s, 'space')) > 0.5 ? `ruang dalam
petunjuk: ${M.CUES.join(', ')}` : "ruang cetek\ntiada petunjuk kedalaman: rupa terletak pada permukaan";
      case 'trans': return `satah hadapan ${pc(M.opAt(M.U(s, 'trans')))} legap
filem: 1 helaian ${pc(M.cover(1))}, 2 ${pc(M.cover(2))}, 3 ${pc(M.cover(3))}`;
      case 'time': return `bingkai ${M.cycle(s, 'time', M.FRAMES).k + 1} daripada ${M.FRAMES}
gerakan tersirat: ${M.GHOSTS} ulangan yang memudar`;
    }
    return '';
  },
});
