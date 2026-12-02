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
看见 ${m.sees}；知道 ${m.knows}`; }
      case 'voice': return "Poe 写这一页；叙述者把它说出来\n说给一个认为他疯了的“you”";
      case 'speaker': { const a = M.manAt(M.U(s, 'speaker')); return `第 ${a.i + 1} 行：${M.HARDY_MAN.lines[a.i]}
${M.MAN_BEATS[a.i]} 拍${M.MAN_BEATS[a.i] > 1 ? 's' : ''}（${M.MAN_BEATS[a.i] - 1} 个破折号${M.MAN_BEATS[a.i] === 2 ? '' : 'es'}）`; }
      case 'distance': return page.look.reader ? "简，结婚十年后，转向读者" : `距离：${M.distName(M.distU(M.U(s, 'distance')))}
显示的细节：${Math.round(M.DETAILS * (1 - 0.85 * M.distU(M.U(s, 'distance'))))} / ${M.DETAILS}`;
      case 'stream': return "一段连续不断的思绪\n现在 → Bourton → Peter Walsh → 现在";
      case 'dial': { const k = M.dialStep(M.U(s, 'dial')); return `已读的词：${k} / ${M.TONE_WORDS.length}
语气：${M.dialName(M.dialAt(M.U(s, 'dial')))}`; }
      case 'diction': { const u = M.U(s, 'diction'); return `叙述者的词：${M.tilesIn(u, M.DICTION.gilman.length)}
平实的词：${M.tilesIn(u, M.DICTION.plain.length)}`; }
      case 'syntax': return `${M.SENTENCES} 个句子，${M.CLAUSES.length} 个分句，没有主要动词
“fog” ${M.FOG_ALL} 次；${M.FOG_OPEN} 个分句以它开头`;
      case 'omit': { const a = M.dukeAt(M.U(s, 'omit')), d = M.DUKE[Math.max(a.k, 0)]; return `第 ${a.line} / ${M.DUCHESS.lines.length} 行
谈到：${d.name}`; }
      case 'gap': return `说的是：平静
表现出：${M.agitIn(M.U(s, 'gap'))} / ${M.AGIT_N} 种激动的迹象`;
      case 'voices': { const i = M.ruinAt(M.U(s, 'voices')); return `第 ${i + 1} 行：${M.RUINED_WHO[i] === 'friend' ? "朋友" : '’Melia'}
朋友 ${M.RUIN_COUNT.friend} 行 · ’Melia ${M.RUIN_COUNT.melia} 行`; }
      case 'shift': return "红色：当时的男孩 · 蓝色：现在的男人\n这是示意，不是测量";
    }
    return '';
  },
});
