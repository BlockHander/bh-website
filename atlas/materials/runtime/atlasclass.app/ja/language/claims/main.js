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
      case 'arch': return `claim ${M.ARCH.length} 個 · 根拠 ${M.ARCH.flat().length} 個
${M.archStep(M.U(s, 'arch')) || "上がったときと同じように下りてくる"}`;
      case 'pillar': return M.pillarStep(M.U(s, 'pillar'));
      case 'kinds': { const e = M.EVIDENCE[M.turn(s, 'kinds', M.EVIDENCE.length).k]; return `${e.name}：よく使われる目的は ${e.use}
CED の ${M.EVIDENCE.length} 種類のうち ${M.turn(s, 'kinds', M.EVIDENCE.length).k + 1}`; }
      case 'sag': return `claim: ${M.SAG.claim}\n${M.sagStep(M.U(s, 'sag'))}`;
      case 'preview': { const r = M.previewU(M.U(s, 'preview')), n = r.filter(v => v > 0.9).length; return `thesis は claim を順に ${M.PREVIEW.length} 個予告する
${n} 個が所定の位置に`; }
      case 'defend': { const t = M.THESES[M.turn(s, 'defend', M.THESES.length).k]; return `prompt: ${M.PROMPT}\n${t.kind}`; }
      case 'para': return `claim → 根拠 → commentary
${M.paraStep(M.U(s, 'para'))}`;
      case 'sources': { const n = Math.floor(M.srcU(M.U(s, 'sources')).n + 0.05); return `出典 ${M.SOURCES.length} 件のうち ${Math.min(n, 3)} 件を引用済み
${n ? M.SOURCES.slice(0, n).map(x => `${x.name} ${x.mode}`).join(' · ') : "引用、言い換え、要約のいずれでも、必ず出典を示す"}`; }
      case 'choose': { const c = M.CHOICES[M.turn(s, 'choose', M.CHOICES.length).k]; return `どの根拠が claim をいちばんよく支えるか？
${c.name.toLowerCase()}`; }
      case 'qualify': { const p = M.qualU(M.U(s, 'qualify')); return p.trim > 0.5 && p.back < 0.5 ? "限定つき：most、likely、for most teenagers" : "言い切り：all、always、every"; }
      case 'counter': return M.counterStep(M.U(s, 'counter'));
      case 'revise': { const p = M.reviseU(M.U(s, 'revise')), n = [p.a, p.b, p.c].filter(v => v > 0.9 && p.back < 0.5).length; return `新しい根拠：${n ? M.NEWEV.slice(0, n).map(e => e.name.toLowerCase()).join(', ') : "まだなし"}
${p.fix > 0.5 && p.back < 0.5 ? "thesis を書き直した" : "最初に書いたままの thesis"}`; }
    }
    return '';
  },
});
