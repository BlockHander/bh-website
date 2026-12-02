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
      case 'contrast': { const u = M.U(s, 'contrast'); return `Catherine：${u < 0.4 ? "在荒野上" : u < 0.6 ? `在 Grange 待了 ${M.GRANGE_WEEKS} 週` : "回到家，已經變了"}
風暴與野性 · 庇護與禮儀`; }
      case 'nest': { const p = M.nestU(M.U(s, 'nest')), k = p.tier.filter(t => t > 0.6).length; return `地點：${k ? M.PLACES[k - 1] : '…'}
時間：${p.lamps > 0.5 ? M.TIMES[2] : M.TIMES[1]}`; }
      case 'slope': return page.look.walk ? "下坡，在黃昏\n從派對到死者的家" : "在坡上：Sheridan 家\n在坡下：巷子";
      case 'usher': { const k = Math.min(Math.floor(M.usherU(M.U(s, 'usher')).go), M.USHER_MARKS); return `${M.USHER_MARKS} 個片語中有 ${k} 個在發揮作用
氣氛：${k < M.USHER_MARKS ? 'gathering' : 'gloom'}`; }
      case 'heath': { const t = M.heathT(M.U(s, 'heath')); return `下午 ${hm(t)}
天空 ${Math.round(100 * M.skyB(t))}% · 荒原 ${Math.round(100 * M.heathB(t))}%`; }
      case 'room': { const k = Math.min(Math.floor(M.roomU(M.U(s, 'room')).go + 0.2), M.ROOM.length); return k ? `${M.ROOM[k - 1].what}\n→ ${M.ROOM[k - 1].says}` : "這個房間\n→ 住在裡面的女人"; }
      case 'tree': { const p = M.treeU(M.U(s, 'tree')); return p.view > 0.5 ? "在頂端\n“a vast and awesome world”" : `攀爬：${Math.round(100 * p.climb)}%
先是橡樹，然後是松樹`; }
      case 'city': return M.U(s, 'city') < 0.5 ? `Wordsworth，${M.POEM_YEARS.wordsworth}：黎明，從橋上
“A sight so touching in its majesty”` : `Blake，${M.POEM_YEARS.blake}：午夜，在街頭
“Marks of weakness, marks of woe”`;
      case 'fog': return M.fogU(M.U(s, 'fog')).sym > 0.5 ? "霧象徵\n法院的混亂" : "“Fog everywhere”\n在法院最濃";
      case 'woods': { const p = M.woodsU(M.U(s, 'woods')); return p.leave > 0.05 ? "“miles to go before I sleep”\n道路：責任" : "“The darkest evening of the year”\n樹林：休息"; }
      case 'stage': return "Trifles (1916)，開場\n男人：爐子 · 女人：門";
      case 'claim': { const p = M.claimU(M.U(s, 'claim')); return p.claim > 0.5 ? "細節 → 功能 → 主張\n一個站得住腳的詮釋" : `已收集 ${M.CLAIM_MARKS} 個細節中的 ${Math.min(Math.floor(p.go), M.CLAIM_MARKS)} 個`; }
    }
    return '';
  },
});
