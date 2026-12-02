// Chapter 4: narration, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: ['fp', 'lim', 'third', 'reader'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'cones': { const L = page.look, u = M.U(s, 'cones'), w = M.modeW(u, L.third ? M.CYCLE_3RD : M.CYCLE_ALL), k = L.fp ? 'fp' : L.lim ? 'lim' : Object.keys(w).reduce((a, b) => w[b] > w[a] ? b : a), m = M.MODES.find(x => x.key === k);
        return `${m.name}：${m.who}
看見 ${m.sees}；知道 ${m.knows}`; }
      case 'voice': return "Poe 寫下這一頁；敘述者把它說出來\n對象是一個認為他瘋了的 “you”";
      case 'speaker': { const a = M.manAt(M.U(s, 'speaker')); return `第 ${a.i + 1} 行：${M.HARDY_MAN.lines[a.i]}
${M.MAN_BEATS[a.i]} beat${M.MAN_BEATS[a.i] > 1 ? 's' : ''}（${M.MAN_BEATS[a.i] - 1} dash${M.MAN_BEATS[a.i] === 2 ? '' : 'es'}）`; }
      case 'distance': return page.look.reader ? "Jane，結婚十年後，轉向讀者" : `距離：${M.distName(M.distU(M.U(s, 'distance')))}
顯示的細節：${M.DETAILS} 中的 ${Math.round(M.DETAILS * (1 - 0.85 * M.distU(M.U(s, 'distance'))))}`;
      case 'stream': return "一段連續不斷的思緒";
      case 'dial': { const k = M.dialStep(M.U(s, 'dial')); return `已讀的字詞：${M.TONE_WORDS.length} 中的 ${k}
語調：${M.dialName(M.dialAt(M.U(s, 'dial')))}`; }
      case 'diction': { const u = M.U(s, 'diction'); return `敘述者的字詞：${M.tilesIn(u, M.DICTION.gilman.length)}
平實的字詞：${M.tilesIn(u, M.DICTION.plain.length)}`; }
      case 'syntax': return `${M.SENTENCES} 個句子，${M.CLAUSES.length} 個子句，沒有主要動詞
“fog” 出現 ${M.FOG_ALL} 次；${M.FOG_OPEN} 個子句以它開頭`;
      case 'omit': { const a = M.dukeAt(M.U(s, 'omit')), d = M.DUKE[Math.max(a.k, 0)]; return `第 ${a.line} 行，共 ${M.DUCHESS.lines.length} 行
正在談：${d.name}`; }
      case 'gap': return `說的是：冷靜
顯示的是：${M.AGIT_N} 個激動跡象中的 ${M.agitIn(M.U(s, 'gap'))} 個`;
      case 'voices': { const i = M.ruinAt(M.U(s, 'voices')); return `第 ${i + 1} 行：${M.RUINED_WHO[i] === 'friend' ? "朋友" : '’Melia'}
朋友 ${M.RUIN_COUNT.friend} 行 · ’Melia ${M.RUIN_COUNT.melia}`; }
      case 'shift': return "紅色：當時的男孩 · 藍色：現在的男人\n僅供示意，不是測量值";
    }
    return '';
  },
});
