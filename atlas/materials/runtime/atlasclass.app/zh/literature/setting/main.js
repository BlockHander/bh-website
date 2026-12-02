// Chapter 2: setting, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const hm = m => { const t = 210 + m; return `${Math.floor(t / 60) % 12 || 12}:${String(Math.round(t % 60)).padStart(2, '0')}`; };

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['walk'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'contrast': { const u = M.U(s, 'contrast'); return `Catherine：${u < 0.4 ? "在荒原上" : u < 0.6 ? `在 Grange 住了 ${M.GRANGE_WEEKS} 周` : "回到家，已经变了"}
风暴与狂野 · 庇护与礼仪`; }
      case 'nest': { const p = M.nestU(M.U(s, 'nest')), k = p.tier.filter(t => t > 0.6).length; return `地点：${k ? M.PLACES[k - 1] : '…'}
时间：${p.lamps > 0.5 ? M.TIMES[2] : M.TIMES[1]}`; }
      case 'slope': return page.look.walk ? "走下山坡，在黄昏时\n从宴会到死者的家" : "上坡：Sheridan 家\n坡下：小巷";
      case 'usher': { const k = Math.min(Math.floor(M.usherU(M.U(s, 'usher')).go), M.USHER_MARKS); return `${k} / ${M.USHER_MARKS} 个短语在起作用
情绪：${k < M.USHER_MARKS ? 'gathering' : 'gloom'}`; }
      case 'heath': { const t = M.heathT(M.U(s, 'heath')); return `下午 ${hm(t)} 点
天空 ${Math.round(100 * M.skyB(t))}% · 荒原 ${Math.round(100 * M.heathB(t))}%`; }
      case 'room': { const k = Math.min(Math.floor(M.roomU(M.U(s, 'room')).go + 0.2), M.ROOM.length); return k ? `${M.ROOM[k - 1].what}\n→ ${M.ROOM[k - 1].says}` : "房间\n→ 其中的那个女人"; }
      case 'tree': { const p = M.treeU(M.U(s, 'tree')); return p.view > 0.5 ? "在顶上\n“a vast and awesome world”" : `攀登：${Math.round(100 * p.climb)}%
橡树，然后是松树`; }
      case 'city': return M.U(s, 'city') < 0.5 ? `Wordsworth，${M.POEM_YEARS.wordsworth}：黎明，在桥上
“A sight so touching in its majesty”` : `Blake，${M.POEM_YEARS.blake}：午夜，在街头
“Marks of weakness, marks of woe”`;
      case 'fog': return M.fogU(M.U(s, 'fog')).sym > 0.5 ? "雾象征着\n法院的混乱" : "“Fog everywhere”\n在法院最浓";
      case 'woods': { const p = M.woodsU(M.U(s, 'woods')); return p.leave > 0.05 ? "“miles to go before I sleep”\n道路：责任" : "“The darkest evening of the year”\n树林：休息"; }
      case 'stage': return "Trifles (1916)，开头\n男人们：炉子 · 女人们：门";
      case 'claim': { const p = M.claimU(M.U(s, 'claim')); return p.claim > 0.5 ? "细节 → 功能 → 主张\n一种可辩护的阐释" : `已汇集 ${Math.min(Math.floor(p.go), M.CLAIM_MARKS)} / ${M.CLAIM_MARKS} 个细节`; }
    }
    return '';
  },
});
