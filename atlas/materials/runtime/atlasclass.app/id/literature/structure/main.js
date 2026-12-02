// Chapter 3: plot and structure, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n0 = n => n.toLocaleString('en-US');

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['reveal', 'irony'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'curve': { const k = M.curveAt(M.U(s, 'curve')); return k ? `adegan ${k} dari ${M.OED.length}: ${M.OED[k - 1].name}
${k > M.CLIMAX ? "setelah klimaks: ketegangan turun" : "ketegangan naik"}` : "Oedipus the King"; }
      case 'chain': { const p = M.chainP(M.U(s, 'chain')), k = Math.min(Math.round(p), M.NECK.length - 1); return `peristiwa ${k + 1} dari ${M.NECK.length}: ${M.NECK[k].name}
tiap peristiwa disebabkan oleh yang sebelumnya`; }
      case 'expo': return `${M.HOUR.paras.length} paragraf
ditanam di 1, dituai di ${M.HOUR.end + 1}`;
      case 'conflict': return "eksternal: para pria melawan para perempuan\ninternal: hukum melawan simpati";
      case 'order': return M.orderW(M.U(s, 'order')) < 0.5 ? "urutan di halaman: I, II, III\nBagian II adalah flashback" : "urutan dalam cerita: II, I, III\nIII terjadi dalam sekejap";
      case 'pace': return `${n0(M.OWL[2].words)} dari ${n0(M.OWL_WORDS)} kata
untuk saat jatuhnya`;
      case 'doors': return "dua pintu; satu terbuka\ncerita berakhir sebelum kita melihat";
      case 'fold': return "baris 1–8: keputusasaan\nbaris 9, “Yet”: baris 9–14, kegembiraan";
      case 'contrast': return `antitesis: ${M.TWO.length} pasangan seimbang
paradoks: “${M.OXY[M.oxyAt(s).k].join(' ')}”`;
      case 'pattern': return `${M.S130.length} perbandingan yang ia kalahkan
lalu “And yet”`;
      case 'lines': { const r = M.linesU(M.U(s, 'lines')); return `baris ${r.line + 1}: berakhir “${M.stopOf(M.FROST[r.line])}”
${M.FROST.filter(M.FULL).length} tanda titik dalam ${M.FROST.length} baris`; }
      case 'sonnet': return `tertutup: ${M.SON73.length} baris, 4 + 4 + 4 + 2
terbuka: ${M.WHIT.length} baris, tanpa pola tetap`;
    }
    return '';
  },
});
