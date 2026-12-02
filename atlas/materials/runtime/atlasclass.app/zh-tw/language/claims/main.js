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
      case 'arch': return `${M.ARCH.length} 個主張 · ${M.ARCH.flat().length} 則證據
${M.archStep(M.U(s, 'arch')) || "拆解的過程與建造時相反"}`;
      case 'pillar': return M.pillarStep(M.U(s, 'pillar'));
      case 'kinds': { const e = M.EVIDENCE[M.turn(s, 'kinds', M.EVIDENCE.length).k]; return `${e.name}：常用來${e.use}
CED 中的類型：${M.turn(s, 'kinds', M.EVIDENCE.length).k + 1} / ${M.EVIDENCE.length}`; }
      case 'sag': return `claim: ${M.SAG.claim}\n${M.sagStep(M.U(s, 'sag'))}`;
      case 'preview': { const r = M.previewU(M.U(s, 'preview')), n = r.filter(v => v > 0.9).length; return `論點承諾了 ${M.PREVIEW.length} 個主張，依序排列
已就位 ${n} 個`; }
      case 'defend': { const t = M.THESES[M.turn(s, 'defend', M.THESES.length).k]; return `prompt: ${M.PROMPT}\n${t.kind}`; }
      case 'para': return `主張 → 證據 → 評述
${M.paraStep(M.U(s, 'para'))}`;
      case 'sources': { const n = Math.floor(M.srcU(M.U(s, 'sources')).n + 0.05); return `已引用 ${Math.min(n, 3)} / ${M.SOURCES.length} 份資料
${n ? M.SOURCES.slice(0, n).map(x => `${x.name} ${x.mode}`).join(' · ') : "引述、改寫或摘要；一定要註明出處"}`; }
      case 'choose': { const c = M.CHOICES[M.turn(s, 'choose', M.CHOICES.length).k]; return `哪一則證據最能支持這個主張？
${c.name.toLowerCase()}`; }
      case 'qualify': { const p = M.qualU(M.U(s, 'qualify')); return p.trim > 0.5 && p.back < 0.5 ? "有所限定：most、likely、for most teenagers" : "絕對：all、always、every"; }
      case 'counter': return M.counterStep(M.U(s, 'counter'));
      case 'revise': { const p = M.reviseU(M.U(s, 'revise')), n = [p.a, p.b, p.c].filter(v => v > 0.9 && p.back < 0.5).length; return `新證據：${n ? M.NEWEV.slice(0, n).map(e => e.name.toLowerCase()).join(', ') : "尚無"}
${p.fix > 0.5 && p.back < 0.5 ? "修訂後的論點" : "最初寫下的論點"}`; }
    }
    return '';
  },
});
