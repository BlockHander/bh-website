// World History 6–7, chapter 7: ancient Greece, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: ['war'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 16 : clock }),   // 16 s: hands up, Xerxes at Thermopylae, the Parthenon roofed, Alexander in Central Asia
  readout({ c }, page) {
    switch (page.scene) {
      case 'sea': return `顯示 ${M.POLEIS.length} 個城邦和 ${M.COLONIES.length} 個殖民地
希臘移民航向新的城市`;
      case 'war': { const b = [...M.BATTLES].reverse().find(x => M.battleOn(x, c) > 0.5); return `${M.yr(M.warYear(c))}\n${b ? `${b.name}: ${b.win}` : M.warU(c) < 0.4 ? "大流士的艦隊駛向雅典" : "薛西斯的大軍向南進軍"}`; }
      case 'athens': { const v = M.voteCount(c); return v ? `投票:${v.yes} 贊成,${v.no} 反對
${v.yes > v.no ? "提案通過" : "提案未通過"}` : "公民大會在辯論\n只有公民可以投票"; }
      case 'sparta': return `${M.SPARTA.kings} 位國王 · ${M.SPARTA.elders} 位長老 · ${M.SPARTA.ephors} 位監察官
希洛人遠比斯巴達人多`;
      case 'golden': return `已立起的柱子:${M.colsUp(c)} / ${M.COLS}
建於 ${M.span(...M.PARTH.built)}`;
      case 'alex': { const s = M.stopAt(M.marchU(c)); return `${M.yr(s[3])}
亞歷山大在 ${s[0]}`; }
      default: return '';
    }
  },
});
