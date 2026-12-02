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
      case 'arch': return `${M.ARCH.length} luận điểm · ${M.ARCH.flat().length} dẫn chứng
${M.archStep(M.U(s, 'arch')) || "và nó được gỡ xuống theo cách nó được dựng lên"}`;
      case 'pillar': return M.pillarStep(M.U(s, 'pillar'));
      case 'kinds': { const e = M.EVIDENCE[M.turn(s, 'kinds', M.EVIDENCE.length).k]; return `${e.name}: thường dùng để ${e.use}
${M.turn(s, 'kinds', M.EVIDENCE.length).k + 1} trong ${M.EVIDENCE.length} loại trong CED`; }
      case 'sag': return `claim: ${M.SAG.claim}\n${M.sagStep(M.U(s, 'sag'))}`;
      case 'preview': { const r = M.previewU(M.U(s, 'preview')), n = r.filter(v => v > 0.9).length; return `luận đề hứa hẹn ${M.PREVIEW.length} luận điểm, theo thứ tự
${n} đã vào chỗ`; }
      case 'defend': { const t = M.THESES[M.turn(s, 'defend', M.THESES.length).k]; return `prompt: ${M.PROMPT}\n${t.kind}`; }
      case 'para': return `luận điểm → dẫn chứng → phần bình luận
${M.paraStep(M.U(s, 'para'))}`;
      case 'sources': { const n = Math.floor(M.srcU(M.U(s, 'sources')).n + 0.05); return `${Math.min(n, 3)} trên ${M.SOURCES.length} nguồn được trích dẫn
${n ? M.SOURCES.slice(0, n).map(x => `${x.name} ${x.mode}`).join(' · ') : "trích dẫn, diễn giải hoặc tóm tắt; luôn nêu nguồn"}`; }
      case 'choose': { const c = M.CHOICES[M.turn(s, 'choose', M.CHOICES.length).k]; return `dẫn chứng nào ủng hộ luận điểm tốt nhất?
${c.name.toLowerCase()}`; }
      case 'qualify': { const p = M.qualU(M.U(s, 'qualify')); return p.trim > 0.5 && p.back < 0.5 ? "có giới hạn: most, likely, for most teenagers" : "tuyệt đối: all, always, every"; }
      case 'counter': return M.counterStep(M.U(s, 'counter'));
      case 'revise': { const p = M.reviseU(M.U(s, 'revise')), n = [p.a, p.b, p.c].filter(v => v > 0.9 && p.back < 0.5).length; return `dẫn chứng mới: ${n ? M.NEWEV.slice(0, n).map(e => e.name.toLowerCase()).join(', ') : "chưa có"}
${p.fix > 0.5 && p.back < 0.5 ? "luận đề đã được sửa" : "luận đề như viết lần đầu"}`; }
    }
    return '';
  },
});
