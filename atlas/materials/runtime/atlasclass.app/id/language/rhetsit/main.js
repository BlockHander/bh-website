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
eksigensi → penulis → pesan → audiens, dalam konteks`;
      case 'spark': return M.frac(M.clk(s, 'spark') / M.RING_P) < M.WRITER_D / M.RING_R ? "eksigensi: sebuah peristiwa\nyang belum dijawab" : "eksigensi sampai ke penulis\nsebuah teks dimulai";
      case 'aim': { const t = M.turn(s, 'aim', M.AIMS.length); return `tujuan ${t.k + 1} dari ${M.AIMS.length}: ${M.AIMS[t.k].name}
tujuan sebelumnya tetap tercapai`; }
      case 'crowd': return page.look.appeal ? `${M.SHARE} dari ${M.CROWD_N} memegang nilai yang disasar
mereka berbalik menghadap pesan` : `${M.CROWD_N} orang dalam ${M.GROUPS.length} kelompok
nilai bersama dan nilai perseorangan`;
      case 'context': { const c = M.CONTEXTS[M.ctxAt(s).k]; return `${c.time} · ${c.place}\n${c.occasion}: ${c.form}`; }
      case 'writer': return M.writerStep(M.U(s, 'writer'));
      case 'bridge': { const b = M.BRIDGES[M.bridgeAt(s).k]; return `${b.name}\n${b.holds ? "jembatan bertahan: pesan menyeberang" : "tidak ada pijakan: jembatan runtuh"}`; }
      case 'two': return `satu klaim
${M.AUDS.map(a => `${a.name}: ${a.register}`).join(' · ')}`;
      case 'frame': return M.frameStep(M.U(s, 'frame')) || "dan lagi";
      case 'objection': { const k = M.objAt(s).k; return `keberatan ${k + 1} dari ${M.OBJ.n}: “${M.OBJECTIONS[k]}”
jawaban: ${M.ANSWERS[k]}`; }
      case 'fit': { const i = [0, 1, 3, 2][M.fitAt(s).k]; return `mencoba (${M.CANDS[i]})
${i === M.FIT_KEY ? "cocok dengan tujuan dan audiens" : "kalimat yang bagus, tugas yang salah"}`; }
    }
    return '';
  },
});
