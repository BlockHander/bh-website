// Chapter 5: the Sustained Investigation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const kind = p => p.kind === 'work' ? 'work' : p.kind === 'process' ? "documentação do processo" : 'detail';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wall': { const k = M.wallCount(M.U(s, 'wall')); return `${k} de ${M.N_IMAGES} imagens${k ? `: ${kind(M.PLAN[k - 1])}` : ''}
${Math.round(100 * M.SHARE.si)}% da nota do portfólio`; }
      case 'fields': { const w = M.fieldsU(M.U(s, 'fields')), [n, max] = M.FIELDS[1]; return `${n.toLowerCase()}: ${Math.round(M.EX_LEN[n] * w)} de ${max} caracteres
tamanho ${M.sizeStr(M.PLAN[M.EX_I])}`; }
      case 'practice': { const a = M.pracAt(M.U(s, 'practice')); return `tentativa ${a.k + 1} de ${M.WOB.length}, cordão ${a.coils} de ${M.COILS}
oscilação ±${M.WOB[a.k]} mm`; }
      case 'experiment': return `${M.TESTS[M.testAt(s).k].q}
o controle continua como estava`;
      case 'revise': { const u = M.U(s, 'revise'); return `${M.reviseStep(u)}
distância até o estado desejado ${Math.round(100 * M.gapOf(u))}%`; }
      case 'path': { const k = M.pathAt(M.U(s, 'path')), p = M.PLAN[k]; return `imagem ${k + 1} de ${M.N_IMAGES}: ${kind(p)}
tamanho ${M.sizeStr(p)}`; }
      case 'writing': { const u = M.U(s, 'writing'); return M.DRAFTS.map((d, j) => `proposta ${j + 1}: ${M.charsAt(d, u)} de ${M.PROMPT_MAX} caracteres`).join('\n'); }
      case 'rubric': { const { k, u } = M.rubAt(s); return `${M.ROWS.map(r => `${r.key} ${M.tokenAt(r, k, u).drop > 0.9 ? M.tokenAt(r, k, u).sc : '·'}`).join('  ')}
cada linha de 1 a 3, avaliada por si`; }
      case 'ai': { const k = M.aiAt(s).k; return k < M.STAGES.length ? `IA generativa em ${M.STAGES[k]}: permitida
cite-a; descreva-a nas propostas` : "IA generativa na obra final: não permitida\nsó as partes feitas pelo estudante são avaliadas"; }
    }
    return '';
  },
});
