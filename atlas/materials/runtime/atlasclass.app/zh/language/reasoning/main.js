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
      case 'path': { const k = Math.min(Math.floor(M.walkAt(M.U(s, 'path'))), M.STEPS - 1), kind = M.PATH[k]; return `第 ${k + 1} 步，共 ${M.STEPS} 步：${kind === 'e' ? 'evidence' : kind === 'c' ? "一个分论点" : "中心论点"}
${M.CLAIMS} 个分论点，一个中心论点`; }
      case 'twoways': return "上：先是中心论点，然后是理由\n下：先是理由，最后到达中心论点";
      case 'commentary': { const p = M.comU(M.U(s, 'commentary')); return `评述：${Math.round(M.PLANKS * p.build)} / ${M.PLANKS} 块木板
${p.climb >= 1 ? "读者到达了分论点" : "概述绕了一圈，原地不动"}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 ? "缺失的一步，补全：\n曾经有帮助的，将永远有帮助" : `第 ${M.GAP.missing + 1} 步，共 ${M.GAP.stones} 步：缺失
读者无法继续`; }
      case 'levels': { const l = M.LEVELS[M.part(s, 'levels', 3).k]; return `${l.name.toLowerCase()}:\n${l.text}`; }
      case 'threads': return `${M.FREEDOMS.length} 个句子，一个框架
重复：“… in the world”`;
      case 'bridges': { const t = M.TRANS[M.transAt(s).k]; return `${t.name.toLowerCase()}: ${t.words.slice(0, 3).join(', ')}\n${t.rel}`; }
      case 'shelf': return `${M.METHODS.length} 种展开方式
CED 中点名了 ${M.METHODS.filter(m => m.core).length} 种（REO-1.H）`;
      case 'induct': { const p = M.indU(M.U(s, 'induct')); return p.a3 > 0.5 ? "演绎：规律 → 这个苹果\n“I will not have that apple”" : `归纳：${M.APPLES.tried} 个个案 → 一条规律
“${M.APPLES.law}”`; }
      case 'arrange': return M.arrW(M.U(s, 'arrange')) < 0.5 ? `chronological\n${M.FLOOD.map(f => f.year).join(' → ')}` : `按重要性排序
最有力的放最后`;
      case 'insert': { const p = M.insU(M.U(s, 'insert')); return p.move > 0.5 ? `在第 ${M.DRAFT.right} 句之后：合适
它解释了前面的那句` : `在第 ${M.DRAFT.wrong} 句之后？
那里没有什么需要它解释`; }
    }
    return '';
  },
});
