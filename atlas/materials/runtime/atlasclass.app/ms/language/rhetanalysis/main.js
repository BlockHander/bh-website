// Chapter 6: the rhetorical analysis essay (AP English Language, free-response question 2), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'strip': { const c = M.CHOICES[M.beat(s, 'strip', M.CHOICES.length).k]; return `ayat ${c.n}: Roosevelt ${c.name}
mengapa: ${c.why}`; }
      case 'prompt': return `latar belakang → situasi retorik
${M.FACTS.map(f => f.name).join(' · ')}`;
      case 'situation': { const u = M.U(s, 'situation'); return u < 0.24 ? "exigence: Kemelesetan Besar" : u < 0.6 ? "penulis menjawab: satu mesej" : "tujuan: keyakinan, kemudian tindakan"; }
      case 'thesis': { const t = M.THESES[M.beat(s, 'thesis', 3).k]; return `Baris A: ${t.ok ? "1 markah" : "0 markah"}
${t.why}`; }
      case 'organize': return M.orgW(M.U(s, 'organize')) < 0.5 ? `mengikut pergerakan: ${M.MOVES.length} peringkat, berurutan` : "mengikut pilihan: satu pilihan bagi setiap perenggan";
      case 'evidence': return M.U(s, 'evidence') < 0.5 ? `tersemat: ${M.EMBED_WORDS} patah perkataan, di dalam ayat anda` : "dijatuhkan: satu blok, di luarnya";
      case 'chain': { const k = Math.min(3, Math.floor(Math.max(0, M.U(s, 'chain') - 0.08) / 0.2)); return M.CHAIN.slice(0, k + 1).map(c => c.name).join(' → '); }
      case 'bands': { const b = M.BANDS[M.beat(s, 'bands', M.BANDS.length).k]; return `Baris B: ${b.pts} daripada 4`; }
      case 'tension': return `keterusterangan ⟷ keyakinan
engsel: “${M.TENSION.hinge}”`;
      case 'essay': { const p = M.ESSAY[M.beat(s, 'essay', M.ESSAY.length).k]; return `${p.text.split(/\s+/).length} patah perkataan
memetik ayat ${p.s.join(', ')}`; }
      case 'score': return `A ${M.SCORE[0].pts} + B ${M.SCORE[1].pts} + C ${M.SCORE[2].pts} = ${M.TOTAL} daripada ${M.EXAM.points}`;
      case 'traps': { const t = M.TRAPS[M.beat(s, 'traps', M.TRAPS.length).k]; return `${t.name}\nfix: ${t.fix}`; }
    }
    return '';
  },
});
