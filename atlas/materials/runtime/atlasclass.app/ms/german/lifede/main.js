// Chapter 5: contemporary life, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'day': { const h = M.hourAt(M.U(s, 'day')); return `${M.clock(h)}
kedai: hari bekerja ${M.clock(M.DAYS.work.shops[0])}–${M.clock(M.DAYS.work.shops[1])} · Ahad tutup`; }
      case 'infer': return `dinyatakan: ${M.STORY.infer[0].says}
disimpulkan: ${M.STORY.infer[0].means}`;
      case 'chart': return `${M.BIKE.rows[0][0]}: ${M.BIKE.rows[0][1]}% → ${M.BIKE.rows.at(-1)[0]}: ${M.BIKE.rows.at(-1)[1]}%
Sekolah Graz (rekaan)`;
      case 'guide': { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return `${n} daripada ${M.STEPS.length} langkah
${n > M.STEP_INFER ? `langkah ${M.STEP_INFER + 1}: buat inferens sebabnya` : "perintah formal, mengikut urutan"}`; }
      case 'clause': { const j = M.JOIN[M.turn(s, 'clause', M.JOIN.length).k]; return `${M.MAIN} ${j.w} ${(j.end ? [M.CLAUSE[0], M.CLAUSE[2], M.CLAUSE[1]] : M.CLAUSE).join(' ')}.\n${j.kind}`; }
      case 'modal': { const k = M.turn(s, 'modal', 6).k; return `${M.PERSONS[k]}: ${M.MODALS.map(m => m.f[k]).join(' · ')}
modal kedua, infinitif terakhir`; }
      case 'wechsel': { const p = M.wechselU(M.U(s, 'wechsel')), q = M.PUT[p.rest > 0.5 ? 1 : 0]; return `${q.words.join(' ')}\n${q.q} ${q.kase}`; }
      case 'future': return `kala kini + perkataan masa: ${M.PLANS[0].de}
werden + infinitif: ${M.PLANS[2].de}`;
      case 'register': { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return `${t.who}\n${t.open} … ${t.close}`; }
      case 'fix': { const p = M.fixU(M.U(s, 'fix')); return p.repair > 0.5 && p.back < 0.5 ? `${M.FIX.words.join(' ')}\nrepaired` : "satu kesilapan\ndidengar, kemudian dibetulkan"; }
      case 'cite': return `${M.CITES[M.citeU(M.U(s, 'cite')).k][0]}
namakan setiap sumber semasa menggunakannya`;
      case 'compare': return `${M.COMPARE.left} · ${M.COMPARE.right}
produk · amalan · perspektif`;
      case 'qa': { const q = M.qaU(M.U(s, 'qa')); return `soalan ${q.k + 1} daripada ${M.QA.qs.length} · ${Math.round(M.QA.seconds * q.sweep)} daripada ${M.QA.seconds} s
didengar ${M.QA.plays} kali`; }
    }
    return '';
  },
});
