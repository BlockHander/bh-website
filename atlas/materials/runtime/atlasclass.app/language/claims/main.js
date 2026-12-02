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
      case 'arch': return `${M.ARCH.length} claims · ${M.ARCH.flat().length} pieces of evidence\n${M.archStep(M.U(s, 'arch')) || 'and it comes down the way it went up'}`;
      case 'pillar': return M.pillarStep(M.U(s, 'pillar'));
      case 'kinds': { const e = M.EVIDENCE[M.turn(s, 'kinds', M.EVIDENCE.length).k]; return `${e.name}: often used to ${e.use}\n${M.turn(s, 'kinds', M.EVIDENCE.length).k + 1} of ${M.EVIDENCE.length} kinds in the CED`; }
      case 'sag': return `claim: ${M.SAG.claim}\n${M.sagStep(M.U(s, 'sag'))}`;
      case 'preview': { const r = M.previewU(M.U(s, 'preview')), n = r.filter(v => v > 0.9).length; return `the thesis promises ${M.PREVIEW.length} claims, in order\n${n} in place`; }
      case 'defend': { const t = M.THESES[M.turn(s, 'defend', M.THESES.length).k]; return `prompt: ${M.PROMPT}\n${t.kind}`; }
      case 'para': return `claim → evidence → commentary\n${M.paraStep(M.U(s, 'para'))}`;
      case 'sources': { const n = Math.floor(M.srcU(M.U(s, 'sources')).n + 0.05); return `${Math.min(n, 3)} of ${M.SOURCES.length} sources cited\n${n ? M.SOURCES.slice(0, n).map(x => `${x.name} ${x.mode}`).join(' · ') : 'quote, paraphrase or summarize; always attribute'}`; }
      case 'choose': { const c = M.CHOICES[M.turn(s, 'choose', M.CHOICES.length).k]; return `which evidence best supports the claim?\n${c.name.toLowerCase()}`; }
      case 'qualify': { const p = M.qualU(M.U(s, 'qualify')); return p.trim > 0.5 && p.back < 0.5 ? 'qualified: most, likely, for most teenagers' : 'absolute: all, always, every'; }
      case 'counter': return M.counterStep(M.U(s, 'counter'));
      case 'revise': { const p = M.reviseU(M.U(s, 'revise')), n = [p.a, p.b, p.c].filter(v => v > 0.9 && p.back < 0.5).length; return `new evidence: ${n ? M.NEWEV.slice(0, n).map(e => e.name.toLowerCase()).join(', ') : 'none yet'}\n${p.fix > 0.5 && p.back < 0.5 ? 'thesis revised' : 'thesis as first written'}`; }
    }
    return '';
  },
});
