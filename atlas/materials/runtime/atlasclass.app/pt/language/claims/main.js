// Chapter 2: claims and evidence, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'arch': return `afirmações: ${M.ARCH.length} · evidências: ${M.ARCH.flat().length}
${M.archStep(M.U(s, 'arch')) || "e ele desmonta do jeito que foi montado"}`;
      case 'pillar': return M.pillarStep(M.U(s, 'pillar'));
      case 'kinds': { const e = M.EVIDENCE[M.turn(s, 'kinds', M.EVIDENCE.length).k]; return `${e.name}: muito usado para ${e.use}
tipos no CED: ${M.turn(s, 'kinds', M.EVIDENCE.length).k + 1} de ${M.EVIDENCE.length}`; }
      case 'sag': return `claim: ${M.SAG.claim}\n${M.sagStep(M.U(s, 'sag'))}`;
      case 'preview': { const r = M.previewU(M.U(s, 'preview')), n = r.filter(v => v > 0.9).length; return `afirmações prometidas pela tese: ${M.PREVIEW.length}, em ordem
no lugar: ${n}`; }
      case 'defend': { const t = M.THESES[M.turn(s, 'defend', M.THESES.length).k]; return `prompt: ${M.PROMPT}\n${t.kind}`; }
      case 'para': return `afirmação → evidência → comentário
${M.paraStep(M.U(s, 'para'))}`;
      case 'sources': { const n = Math.floor(M.srcU(M.U(s, 'sources')).n + 0.05); return `fontes citadas: ${Math.min(n, 3)} de ${M.SOURCES.length}
${n ? M.SOURCES.slice(0, n).map(x => `${x.name} ${x.mode}`).join(' · ') : "citar, parafrasear ou resumir; sempre atribuir"}`; }
      case 'choose': { const c = M.CHOICES[M.turn(s, 'choose', M.CHOICES.length).k]; return `qual evidência sustenta melhor a afirmação?
${c.name.toLowerCase()}`; }
      case 'qualify': { const p = M.qualU(M.U(s, 'qualify')); return p.trim > 0.5 && p.back < 0.5 ? "qualificada: most, likely, for most teenagers" : "absoluta: all, always, every"; }
      case 'counter': return M.counterStep(M.U(s, 'counter'));
      case 'revise': { const p = M.reviseU(M.U(s, 'revise')), n = [p.a, p.b, p.c].filter(v => v > 0.9 && p.back < 0.5).length; return `nova evidência: ${n ? M.NEWEV.slice(0, n).map(e => e.name.toLowerCase()).join(', ') : "nenhum ainda"}
${p.fix > 0.5 && p.back < 0.5 ? "tese revisada" : "tese como foi escrita primeiro"}`; }
    }
    return '';
  },
});
