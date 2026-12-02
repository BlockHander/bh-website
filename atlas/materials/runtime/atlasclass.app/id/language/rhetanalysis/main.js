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
      case 'strip': { const c = M.CHOICES[M.beat(s, 'strip', M.CHOICES.length).k]; return `kalimat ${c.n}: Roosevelt ${c.name}
mengapa: ${c.why}`; }
      case 'prompt': return `latar → situasi retoris
${M.FACTS.map(f => f.name).join(' · ')}`;
      case 'situation': { const u = M.U(s, 'situation'); return u < 0.24 ? "eksigensi (exigence): Depresi" : u < 0.6 ? "penulis menjawab: sebuah pesan" : "tujuan: keyakinan, lalu tindakan"; }
      case 'thesis': { const t = M.THESES[M.beat(s, 'thesis', 3).k]; return `Baris A: ${t.ok ? "1 poin" : "0 poin"}
${t.why}`; }
      case 'organize': return M.orgW(M.U(s, 'organize')) < 0.5 ? `menurut alur: ${M.MOVES.length} tahap, berurutan` : "menurut pilihan: satu pilihan per paragraf";
      case 'evidence': return M.U(s, 'evidence') < 0.5 ? `disisipkan: ${M.EMBED_WORDS} kata, di dalam kalimatmu` : "dijatuhkan: satu blok, di luar kalimat";
      case 'chain': { const k = Math.min(3, Math.floor(Math.max(0, M.U(s, 'chain') - 0.08) / 0.2)); return M.CHAIN.slice(0, k + 1).map(c => c.name).join(' → '); }
      case 'bands': { const b = M.BANDS[M.beat(s, 'bands', M.BANDS.length).k]; return `Baris B: ${b.pts} dari 4`; }
      case 'tension': return `keterusterangan ⟷ keyakinan
engsel: “${M.TENSION.hinge}”`;
      case 'essay': { const p = M.ESSAY[M.beat(s, 'essay', M.ESSAY.length).k]; return `${p.text.split(/\s+/).length} kata
mengutip kalimat ${p.s.join(', ')}`; }
      case 'score': return `A ${M.SCORE[0].pts} + B ${M.SCORE[1].pts} + C ${M.SCORE[2].pts} = ${M.TOTAL} dari ${M.EXAM.points}`;
      case 'traps': { const t = M.TRAPS[M.beat(s, 'traps', M.TRAPS.length).k]; return `${t.name}\nfix: ${t.fix}`; }
    }
    return '';
  },
});
