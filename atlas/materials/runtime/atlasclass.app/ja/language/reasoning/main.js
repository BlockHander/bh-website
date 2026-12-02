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
      case 'path': { const k = Math.min(Math.floor(M.walkAt(M.U(s, 'path'))), M.STEPS - 1), kind = M.PATH[k]; return `${M.STEPS} 歩のうち ${k + 1} 歩目：${kind === 'e' ? 'evidence' : kind === 'c' ? "claim" : "thesis"}
claim ${M.CLAIMS} 個、thesis 一つ`; }
      case 'twoways': return "上：まず thesis、次に理由\n下：理由から thesis にたどり着く";
      case 'commentary': { const p = M.comU(M.U(s, 'commentary')); return `commentary：${M.PLANKS} 枚の板のうち ${Math.round(M.PLANKS * p.build)} 枚
${p.climb >= 1 ? "読み手が claim にたどり着く" : "要約はぐるりと回って、同じ場所にとどまる"}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 ? "欠けた一歩を言葉にすると：\n一度役に立ったことは、いつも役に立つ" : `${M.GAP.stones} 歩のうち ${M.GAP.missing + 1} 歩目：欠けている
読み手は先へ進めない`; }
      case 'levels': { const l = M.LEVELS[M.part(s, 'levels', 3).k]; return `${l.name.toLowerCase()}:\n${l.text}`; }
      case 'threads': return `${M.FREEDOMS.length} 個の文、一つの枠
繰り返される：“… in the world”`;
      case 'bridges': { const t = M.TRANS[M.transAt(s).k]; return `${t.name.toLowerCase()}: ${t.words.slice(0, 3).join(', ')}\n${t.rel}`; }
      case 'shelf': return `展開の方法 ${M.METHODS.length} 種類
CED が挙げるのは ${M.METHODS.filter(m => m.core).length} 種類 (REO-1.H)`;
      case 'induct': { const p = M.indU(M.U(s, 'induct')); return p.a3 > 0.5 ? "演繹：法則 → このりんご\n“I will not have that apple”" : `帰納：${M.APPLES.tried} 個の事例 → 法則
“${M.APPLES.law}”`; }
      case 'arrange': return M.arrW(M.U(s, 'arrange')) < 0.5 ? `chronological\n${M.FLOOD.map(f => f.year).join(' → ')}` : `重要度順
いちばん強いものを最後に`;
      case 'insert': { const p = M.insU(M.U(s, 'insert')); return p.move > 0.5 ? `${M.DRAFT.right} 文目のあと：合う
その前の文を説明している` : `${M.DRAFT.wrong} 文目のあと？
説明する相手がいない`; }
    }
    return '';
  },
});
