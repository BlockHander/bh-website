// Chapter 6: global contexts, on the shared book.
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
      case 'map': { const p = M.PLACES[M.mapAt(M.U(s, 'map')).k]; return `${p.it}\n${p.has.join(' and ')}`; }
      case 'report': { const p = M.reportU(M.U(s, 'report')), k = p.b > 0.02 && p.back < 0.5 ? 1 : 0; return `${M.PASSES[k].name}\n${M.PASSES[k].listen}`; }
      case 'cable': { const r = M.COMMUTE.find(x => !x.cable); return `有車站：大約一半的時間
${r.quarter}，沒有車站：${r.before} → ${r.after} 分鐘`; }
      case 'link': { const t = M.linkU(M.U(s, 'link')), n = t.filter(v => v > 0.9).length; return `${M.LINKS.length} 個主張中有 ${n} 個連到圖表
兩個來源，一個結論`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 && p.back < 0.5 ? `siccità = ${M.CONTEXT.en}
來自 “mesi di” 和 “razionare l’acqua”` : "一個生字\n讀它周圍的詞"; }
      case 'real': return `se + 現在時 → 未來時
${M.REAL.en}`;
      case 'hypo': { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return `${h.words.join(' ')}\n${h.mood}`; }
      case 'imperf': { const k = M.turn(s, 'imperf', 6).k; return `${M.PERSONS[k]}\n${M.VERBS.map(v => M.imperf(v, k)).join(' · ')}`; }
      case 'conn': { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return `${c.a} ${c.c} ${c.b}\n${c.rel}`; }
      case 'sources': return `${M.SOURCES.length} 個來源：音訊、文章、圖表
三個都用，可得 2 分`;
      case 'claims': return `${M.CLAIMS.length} 個主張，各有證據
第三個先讓步，再回應`;
      case 'essay': { const f = M.essayU(M.U(s, 'essay')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return `${M.PARAS.length} paragraphs\n${k < 0 ? "那一疊" : M.PARAS[k].name}`; }
      case 'rubric': { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return `${r.row} · ${r.name}：${r.pts} / ${M.TOTAL}
${r.need}`; }
      case 'timing': { const m = M.timingAt(M.U(s, 'timing')); let a = 0; const p = M.PLAN.find(x => (a += x.min) > m) ?? M.PLAN.at(-1); return `第 ${Math.floor(m)} 分鐘，共 ${M.MINUTES} 分鐘
${p.name}`; }
    }
    return '';
  },
});
