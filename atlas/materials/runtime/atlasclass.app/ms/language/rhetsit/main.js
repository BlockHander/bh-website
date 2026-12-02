// Chapter 1: the rhetorical situation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['appeal'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'stage': return `${M.stageStep(M.U(s, 'stage'))}
exigence → penulis → mesej → khalayak, dalam konteks`;
      case 'spark': return M.frac(M.clk(s, 'spark') / M.RING_P) < M.WRITER_D / M.RING_R ? "exigence: satu peristiwa\nbelum dijawab" : "exigence sampai kepada penulis\nsebuah teks bermula";
      case 'aim': { const t = M.turn(s, 'aim', M.AIMS.length); return `tujuan ${t.k + 1} daripada ${M.AIMS.length}: ${M.AIMS[t.k].name}
tujuan sebelumnya kekal tercapai`; }
      case 'crowd': return page.look.appeal ? `${M.SHARE} daripada ${M.CROWD_N} memegang nilai yang dirayu
mereka berpaling ke arah mesej` : `${M.CROWD_N} orang dalam ${M.GROUPS.length} kumpulan
nilai bersama dan nilai peribadi`;
      case 'context': { const c = M.CONTEXTS[M.ctxAt(s).k]; return `${c.time} · ${c.place}\n${c.occasion}: ${c.form}`; }
      case 'writer': return M.writerStep(M.U(s, 'writer'));
      case 'bridge': { const b = M.BRIDGES[M.bridgeAt(s).k]; return `${b.name}\n${b.holds ? "ia bertahan: mesej itu menyeberang" : "tiada apa-apa untuk bersandar: ia jatuh"}`; }
      case 'two': return `satu dakwaan
${M.AUDS.map(a => `${a.name}: ${a.register}`).join(' · ')}`;
      case 'frame': return M.frameStep(M.U(s, 'frame')) || "dan sekali lagi";
      case 'objection': { const k = M.objAt(s).k; return `bantahan ${k + 1} daripada ${M.OBJ.n}: “${M.OBJECTIONS[k]}”
jawapan: ${M.ANSWERS[k]}`; }
      case 'fit': { const i = [0, 1, 3, 2][M.fitAt(s).k]; return `mencuba (${M.CANDS[i]})
${i === M.FIT_KEY ? "sesuai dengan tujuan dan khalayak" : "ayat yang baik, tugas yang salah"}`; }
    }
    return '';
  },
});
