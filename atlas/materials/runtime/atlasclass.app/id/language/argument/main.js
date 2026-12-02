// Chapter 7: the argument essay (free-response question 3), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mm = m => `${Math.floor(m)}`.padStart(2, '0') + ':' + `${Math.floor(60 * (m % 1))}`.padStart(2, '0');

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'building': return M.windStep(M.U(s, 'building'));
      case 'prompt': return `${M.STABLE}\n${M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].subject}`;
      case 'terms': return "istilah kunci: value · simplifying\ndefinisikan, lalu posisinya mengikuti";
      case 'roofs': { const t = M.THESES[M.turn(s, 'roofs', M.THESES.length).k]; return `“${t.text}”
Baris A: ${t.verdict}`; }
      case 'sources': return `${M.SOURCES.length} laci bukti
sekarang: ${M.SOURCES[M.turn(s, 'sources', M.SOURCES.length).k].name}`;
      case 'footing': return M.footU(M.U(s, 'footing')).crack > 0.5 && M.footU(M.U(s, 'footing')).back < 0.5 ? "fondasi yang umum retak\nyang spesifik bertahan" : "beban yang sama pada kedua fondasi";
      case 'plan': { const m = M.planMin(M.U(s, 'plan')); return `${mm(m)} dari ${M.PLAN_MIN}:00
${M.planStep(m)}`; }
      case 'column': return M.colStep(M.U(s, 'column'));
      case 'trim': { const p = M.trimU(M.U(s, 'trim')); return p.wide > 0.2 ? `“${M.QUAL.absolute}”
lebih luas daripada klaim-klaimnya` : `dikualifikasi agar sesuai dengan klaim-klaimnya`; }
      case 'bands': { const b = M.BANDS[M.turn(s, 'bands', M.BANDS.length).k]; return `Baris B, ${b.pts} dari 4: bukti ${b.evidence}
komentar ${b.commentary}`; }
      case 'context': return "Baris C: sophistication (kecanggihan), 0 atau 1\nargumen dalam bingkai yang lebih luas";
      case 'essay': return `${M.PARTS.length} paragraf dalam sekitar ${M.PLAN[1].min} menit menulis
tesis di paragraf pertama dan, diperluas, di paragraf terakhir`;
      case 'score': { const n = M.scoreN(M.U(s, 'score')); return `esai contoh: ${n} dari ${M.MAX}
A ${M.SAMPLE.A} · B ${M.SAMPLE.B} · C ${M.SAMPLE.C}`; }
    }
    return '';
  },
});
