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
      case 'curve': { const k = M.curveAt(M.U(s, 'curve')); return k ? `adegan ${k} daripada ${M.OED.length}: ${M.OED[k - 1].name}
${k > M.CLIMAX ? "selepas klimaks: ketegangan jatuh" : "ketegangan meningkat"}` : "Oedipus the King"; }
      case 'chain': { const p = M.chainP(M.U(s, 'chain')), k = Math.min(Math.round(p), M.NECK.length - 1); return `peristiwa ${k + 1} daripada ${M.NECK.length}: ${M.NECK[k].name}
setiap satu disebabkan oleh yang sebelumnya`; }
      case 'expo': return `${M.HOUR.paras.length} perenggan
ditanam dalam 1, dituai dalam ${M.HOUR.end + 1}`;
      case 'conflict': return "luaran: lelaki melawan wanita\ndalaman: undang-undang melawan simpati";
      case 'order': return M.orderW(M.U(s, 'order')) < 0.5 ? "susunan pada halaman: I, II, III\nBahagian II ialah kilas balik" : "susunan dalam cerita: II, I, III\nIII berlaku dalam sekelip mata";
      case 'pace': return `${n0(M.OWL[2].words)} daripada ${n0(M.OWL_WORDS)} perkataan
untuk saat jatuh`;
      case 'doors': return "dua pintu; satu terbuka\ncerita tamat sebelum kita melihat";
      case 'fold': return "baris 1–8: putus asa\nbaris 9, “Yet”: baris 9–14, gembira";
      case 'contrast': return `antitesis: ${M.TWO.length} pasangan seimbang
paradoks: “${M.OXY[M.oxyAt(s).k].join(' ')}”`;
      case 'pattern': return `${M.S130.length} perbandingan yang dikalahkannya
kemudian “And yet”`;
      case 'lines': { const r = M.linesU(M.U(s, 'lines')); return `baris ${r.line + 1}: berakhir “${M.stopOf(M.FROST[r.line])}”
${M.FROST.filter(M.FULL).length} noktah dalam ${M.FROST.length} baris`; }
      case 'sonnet': return `tertutup: ${M.SON73.length} baris, 4 + 4 + 4 + 2
terbuka: ${M.WHIT.length} baris, tiada corak tetap`;
    }
    return '';
  },
});
