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
      case 'strip': { const c = M.CHOICES[M.beat(s, 'strip', M.CHOICES.length).k]; return `frase ${c.n}: Roosevelt ${c.name}
por quê: ${c.why}`; }
      case 'prompt': return `contexto → a situação retórica
${M.FACTS.map(f => f.name).join(' · ')}`;
      case 'situation': { const u = M.U(s, 'situation'); return u < 0.24 ? "exigence: a Depressão" : u < 0.6 ? "o autor responde: uma mensagem" : "o propósito: confiança e depois ação"; }
      case 'thesis': { const t = M.THESES[M.beat(s, 'thesis', 3).k]; return `Linha A: ${t.ok ? "1 ponto" : "0 pontos"}
${t.why}`; }
      case 'organize': return M.orgW(M.U(s, 'organize')) < 0.5 ? `por movimento: ${M.MOVES.length} etapas, em ordem` : "por escolha: uma escolha por parágrafo";
      case 'evidence': return M.U(s, 'evidence') < 0.5 ? `incorporada: ${M.EMBED_WORDS} palavras, dentro da sua frase` : "solta: um bloco, fora dela";
      case 'chain': { const k = Math.min(3, Math.floor(Math.max(0, M.U(s, 'chain') - 0.08) / 0.2)); return M.CHAIN.slice(0, k + 1).map(c => c.name).join(' → '); }
      case 'bands': { const b = M.BANDS[M.beat(s, 'bands', M.BANDS.length).k]; return `Linha B: ${b.pts} de 4`; }
      case 'tension': return `franqueza ⟷ confiança
dobradiça: “${M.TENSION.hinge}”`;
      case 'essay': { const p = M.ESSAY[M.beat(s, 'essay', M.ESSAY.length).k]; return `${p.text.split(/\s+/).length} palavras
cita as frases ${p.s.join(', ')}`; }
      case 'score': return `A ${M.SCORE[0].pts} + B ${M.SCORE[1].pts} + C ${M.SCORE[2].pts} = ${M.TOTAL} de ${M.EXAM.points}`;
      case 'traps': { const t = M.TRAPS[M.beat(s, 'traps', M.TRAPS.length).k]; return `${t.name}\nfix: ${t.fix}`; }
    }
    return '';
  },
});
