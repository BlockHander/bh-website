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
      case 'terms': return "istilah utama: value · simplifying\ntakrifkannya, dan pendirian akan menyusul";
      case 'roofs': { const t = M.THESES[M.turn(s, 'roofs', M.THESES.length).k]; return `“${t.text}”
Baris A: ${t.verdict}`; }
      case 'sources': return `${M.SOURCES.length} laci bukti
kini: ${M.SOURCES[M.turn(s, 'sources', M.SOURCES.length).k].name}`;
      case 'footing': return M.footU(M.U(s, 'footing')).crack > 0.5 && M.footU(M.U(s, 'footing')).back < 0.5 ? "tapak yang umum retak\ntapak yang khusus bertahan" : "beban yang sama pada kedua-dua tapak";
      case 'plan': { const m = M.planMin(M.U(s, 'plan')); return `${mm(m)} daripada ${M.PLAN_MIN}:00
${M.planStep(m)}`; }
      case 'column': return M.colStep(M.U(s, 'column'));
      case 'trim': { const p = M.trimU(M.U(s, 'trim')); return p.wide > 0.2 ? `“${M.QUAL.absolute}”
lebih luas daripada tuntutannya` : `dihadkan supaya muat dengan tuntutannya`; }
      case 'bands': { const b = M.BANDS[M.turn(s, 'bands', M.BANDS.length).k]; return `Baris B, ${b.pts} daripada 4: bukti ${b.evidence}
ulasan ${b.commentary}`; }
      case 'context': return "Baris C: kecanggihan (sophistication), 0 atau 1\nhujah dalam bingkai yang lebih luas";
      case 'essay': return `${M.PARTS.length} perenggan dalam kira-kira ${M.PLAN[1].min} minit penulisan
tesis dalam perenggan pertama dan, diperluas, dalam yang terakhir`;
      case 'score': { const n = M.scoreN(M.U(s, 'score')); return `esei contoh: ${n} daripada ${M.MAX}
A ${M.SAMPLE.A} · B ${M.SAMPLE.B} · C ${M.SAMPLE.C}`; }
    }
    return '';
  },
});
