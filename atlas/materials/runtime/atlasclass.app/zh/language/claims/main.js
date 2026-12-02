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
      case 'arch': return `${M.ARCH.length} 个分论点 · ${M.ARCH.flat().length} 条论据
${M.archStep(M.U(s, 'arch')) || "它怎么升起来，就怎么落下去"}`;
      case 'pillar': return M.pillarStep(M.U(s, 'pillar'));
      case 'kinds': { const e = M.EVIDENCE[M.turn(s, 'kinds', M.EVIDENCE.length).k]; return `${e.name}：常用来${e.use}
CED 列出的 ${M.EVIDENCE.length} 种中的第 ${M.turn(s, 'kinds', M.EVIDENCE.length).k + 1} 种`; }
      case 'sag': return `claim: ${M.SAG.claim}\n${M.sagStep(M.U(s, 'sag'))}`;
      case 'preview': { const r = M.previewU(M.U(s, 'preview')), n = r.filter(v => v > 0.9).length; return `中心论点预告了 ${M.PREVIEW.length} 个分论点，按顺序排列
已就位 ${n}`; }
      case 'defend': { const t = M.THESES[M.turn(s, 'defend', M.THESES.length).k]; return `prompt: ${M.PROMPT}\n${t.kind}`; }
      case 'para': return `分论点 → 论据 → 评述
${M.paraStep(M.U(s, 'para'))}`;
      case 'sources': { const n = Math.floor(M.srcU(M.U(s, 'sources')).n + 0.05); return `已注明出处的材料：${Math.min(n, 3)} / ${M.SOURCES.length}
${n ? M.SOURCES.slice(0, n).map(x => `${x.name} ${x.mode}`).join(' · ') : "引用、转述或概括；一律注明出处"}`; }
      case 'choose': { const c = M.CHOICES[M.turn(s, 'choose', M.CHOICES.length).k]; return `哪条论据最能支持这个分论点？
${c.name.toLowerCase()}`; }
      case 'qualify': { const p = M.qualU(M.U(s, 'qualify')); return p.trim > 0.5 && p.back < 0.5 ? "带限定：most、likely、for most teenagers" : "绝对化：all、always、every"; }
      case 'counter': return M.counterStep(M.U(s, 'counter'));
      case 'revise': { const p = M.reviseU(M.U(s, 'revise')), n = [p.a, p.b, p.c].filter(v => v > 0.9 && p.back < 0.5).length; return `新的论据：${n ? M.NEWEV.slice(0, n).map(e => e.name.toLowerCase()).join(', ') : "暂无"}
${p.fix > 0.5 && p.back < 0.5 ? "修订后的中心论点" : "最初写下的中心论点"}`; }
    }
    return '';
  },
});
