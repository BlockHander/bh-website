// Chapter 7: harmony and voice leading IV, secondary function (tonicization by applied dominants and leading-tone
// chords, and their part writing), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { T } = M;
const nm = r => r.names.map(n => T.show(n + '4', false)).join(' ');
const plain = num => M.rn(num).replace(/<sup>(\d)<\/sup><sub>(\d)<\/sub>/g, '$1$2').replace(/<\/?su[pb]>/g, '');

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: ['lt'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': { const a = M.openAt(s), n = M.OPEN.nums[a.k]; return n ? `C 大調：${plain(n)}
${nm(T.roman(M.KEY, n))}` : "I IV V65/V V I\n低音：F、F♯、G"; }
      case 'tonic': return M.tonicAt(s).g > 0.5 ? `F → F♯：G 被聽成主音
仍在 C 大調中` : `C 大調：沒有升降記號
主音 C`;
      case 'ladder': { const l = M.LADDER[M.ladderAt(s).k], lt = (page.look?.lt ?? 0) > 0.5, num = (lt ? 'viio7/' : 'V7/') + l.t; return `${plain(num)} → ${plain(l.t)}\n${nm(T.roman(M.KEY, num))} → ${nm(l.tgt)}`; }
      case 'modul': { const k = M.modulAt(s).k; return `${M.MODUL.modul.nums.length}的和弦 ${Math.min(k + 1, M.MODUL.modul.nums.length)}
主音化：G 沒有終止`; }
      case 'satb': return `V7/V → V（在 C 調中）
F♯ → G 上行 · C → B 下行`;
      case 'bass': return `女高音 ♯4̂ → 5̂：F♯ → G
暗示 V/V → V`;
      case 'lt': { const a = M.ltAt(s); return a.half ? `viiø7/V：${nm(M.LT.h7)}
m3 m3 M3` : `vii°7/V：${nm(M.LT.o7)}
m3 m3 m3`; }
      case 'ltvl': return `vii°7/V → V（在 C 調中）
F♯ → G 上行 · E♭ → D 下行`;
      case 'errors': return "七音級進下行\n導音上行";
    }
    return '';
  },
});
