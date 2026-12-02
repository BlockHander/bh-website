// Chapter 3: reasoning and organization, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'path': { const k = Math.min(Math.floor(M.walkAt(M.U(s, 'path'))), M.STEPS - 1), kind = M.PATH[k]; return `第 ${k + 1} 步，共 ${M.STEPS} 步：${kind === 'e' ? 'evidence' : kind === 'c' ? "一個主張" : "論點"}
${M.CLAIMS} 個主張，一個論點`; }
      case 'twoways': return "上：先論點，再理由\n下：理由一路走到論點";
      case 'commentary': { const p = M.comU(M.U(s, 'commentary')); return `評述：${M.PLANKS} 塊木板中的 ${Math.round(M.PLANKS * p.build)} 塊
${p.climb >= 1 ? "讀者走到了主張" : "摘要繞一圈，仍留在原地"}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 ? "缺少的那一步，說出來就是：\nwhat helped once will always help" : `第 ${M.GAP.missing + 1} 步，共 ${M.GAP.stones} 步：缺少
讀者無法繼續走`; }
      case 'levels': { const l = M.LEVELS[M.part(s, 'levels', 3).k]; return `${l.name.toLowerCase()}:\n${l.text}`; }
      case 'threads': return `${M.FREEDOMS.length} 個句子，同一個框架
重複出現：“… in the world”`;
      case 'bridges': { const t = M.TRANS[M.transAt(s).k]; return `${t.name.toLowerCase()}: ${t.words.slice(0, 3).join(', ')}\n${t.rel}`; }
      case 'shelf': return `${M.METHODS.length} 種發展方式
CED 列出 ${M.METHODS.filter(m => m.core).length} 種（REO-1.H）`;
      case 'induct': { const p = M.indU(M.U(s, 'induct')); return p.a3 > 0.5 ? "演繹：定律 → 這顆蘋果\n“I will not have that apple”" : `歸納：${M.APPLES.tried} 個個案 → 一條定律
“${M.APPLES.law}”`; }
      case 'arrange': return M.arrW(M.U(s, 'arrange')) < 0.5 ? `chronological\n${M.FLOOD.map(f => f.year).join(' → ')}` : `重要性順序
最強的放最後`;
      case 'insert': { const p = M.insU(M.U(s, 'insert')); return p.move > 0.5 ? `接在第 ${M.DRAFT.right} 句之後：合適
它解釋了前面那一句` : `接在第 ${M.DRAFT.wrong} 句之後？
那裡沒有任何東西需要它來解釋`; }
    }
    return '';
  },
});
